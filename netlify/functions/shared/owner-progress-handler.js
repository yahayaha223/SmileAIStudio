"use strict";
const noStore = {"Content-Type":"application/json; charset=utf-8","Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
const send = (statusCode, body) => ({statusCode, headers:{...noStore}, body:JSON.stringify(body)});
const clean = (value, max=240) => typeof value === "string" ? value.slice(0,max) : "";
function project(raw) {
  if (!raw || !clean(raw.name)) return null;
  const stages = Array.isArray(raw.stages) ? raw.stages : [];
  const scoped = clean(raw.scope) && stages.length && stages.length <= 30
    && stages.every(row => Array.isArray(row) && clean(row[0]) && typeof row[1] === "boolean");
  const checkedAt = typeof raw.checkedAt === "string" && /^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/.test(raw.checkedAt)
    && Number.isFinite(Date.parse(raw.checkedAt)) ? new Date(raw.checkedAt).toISOString() : null;
  return {
    name:clean(raw.name,80), status:clean(raw.status), done:clean(raw.done,700), next:clean(raw.next,700),
    blocker:clean(raw.blocker,700), checkedAt, checkedDate: typeof raw.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.date) && Number.isFinite(Date.parse(raw.date)) && new Date(raw.date).toISOString().slice(0,10) === raw.date ? raw.date : null, scope:scoped ? clean(raw.scope) : null,
    completed:scoped ? stages.filter(row=>row[1]).length : null, total:scoped ? stages.length : null
  };
}
function createHandler({guard, readSnapshot, getOwnerId = () => undefined}) {
  return async function(event) {
    if (event.httpMethod !== "GET") return send(405,{ok:false,error:"method_not_allowed"});
    try {
      const result = await guard(event);
      if (!result?.ok) return send(result?.response?.statusCode === 403 ? 403 : 401, {ok:false,error:"access_denied"});
      if (result.bypass || !result.session) return send(401,{ok:false,error:"access_denied"});
      if (result.user?.role !== "owner" || result.session.roleSnapshot !== "owner" || result.session.purpose === "passkey_enroll")
        return send(403,{ok:false,error:"access_denied"});
      const ownerId = await getOwnerId();
      if (typeof ownerId !== "string" || !ownerId || ownerId !== ownerId.trim() ||
          result.user.id !== ownerId || result.session.userId !== ownerId)
        return send(403,{ok:false,error:"access_denied"});
      const raw = await readSnapshot();
      if (!raw) return send(200,{ok:true,state:"not_connected",projects:[]});
      const data = JSON.parse(raw);
      if (!Array.isArray(data) || !data.length || data.length>20) throw new Error("bad snapshot");
      const projects = data.map(project);
      if (projects.some(x=>!x)) throw new Error("bad project");
      return send(200,{ok:true,state:"recorded",projects});
    } catch (_) { return send(503,{ok:false,error:"unavailable"}); }
  };
}
exports.createHandler=createHandler;
