import { getStore } from "@netlify/blobs";
import authKv from "./shared/auth/auth-kv.js";
import middleware from "./shared/auth/middleware.js";
import progress from "./shared/owner-progress-handler.js";

const SITE="2209c416-7f83-4f50-9124-4d7f549f34ec";
const ORIGIN="https://studio.egaonokiroku.co.jp";
const STORE="smile-studio-owner-progress";
const KEY="production/progress-v1";
const fixed = (status,error) => new Response(JSON.stringify({ok:false,error}), {status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
export function createNativeHandler({makeStore=getStore,guard=middleware.enforceAccess}={}) {
  return async (request, context) => {
    try {
      const url=new URL(request.url);
      if(context?.site?.id!==SITE || context?.deploy?.context!=="production" || context?.deploy?.published!==true || url.origin!==ORIGIN) return fixed(404,"not_found");
      if(request.method!=="GET") return request.method==="HEAD" ? new Response(null,{status:405,headers:{"Cache-Control":"private, no-store","Allow":"GET"}}) : fixed(405,"method_not_allowed");
      const event={httpMethod:request.method,path:url.pathname,headers:Object.fromEntries(request.headers)};
      const store=makeStore({name:authKv.storeNameForEnv(),consistency:"strong"});
      let config;
      async function readConfig(){
        if(!config) config=(async()=>{
          const data=await makeStore({name:STORE,consistency:"strong"}).get(KEY,{type:"json",consistency:"strong"});
          if(!data||data.version!==1||typeof data.ownerId!=="string"||!/^usr_[a-zA-Z0-9_-]+$/.test(data.ownerId)||!Array.isArray(data.projects)) throw Error("bad_config");
          return data;
        })();
        return config;
      }
      const handler=progress.createHandler({
        guard:(e)=>guard(e,{permissionKey:"api-owner-progress:GET"}),
        getOwnerId:async()=> (await readConfig()).ownerId,
        readSnapshot:async()=>JSON.stringify((await readConfig()).projects)
      });
      const result=await authKv.withRequestStore(store,()=>handler(event));
      return new Response(result.body,{status:result.statusCode,headers:result.headers});
    } catch {return fixed(503,"unavailable");}
  };
}
export default createNativeHandler();
