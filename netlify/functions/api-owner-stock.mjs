import { getStore } from "@netlify/blobs";
import authKv from "./shared/auth/auth-kv.js";
import middleware from "./shared/auth/middleware.js";

const SITE="2209c416-7f83-4f50-9124-4d7f549f34ec";
const ORIGIN="https://studio.egaonokiroku.co.jp";
const STORE="smile-studio-owner-progress";
const KEY="production/progress-v1";
const STOCK_STORE="smile-studio-owner-stock";
const STOCK_KEY="production/stock-study-v1";
const fixed = (status,error) => new Response(JSON.stringify({ok:false,error}), {status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
export function createNativeHandler({makeStore=getStore,guard=middleware.enforceAccess}={}) {
  return async (request, context) => {
    try {
      const url=new URL(request.url);
      if(context?.site?.id!==SITE || context?.deploy?.context!=="production" || context?.deploy?.published!==true || url.origin!==ORIGIN) return fixed(404,"not_found");
      if(request.method!=="GET") return request.method==="HEAD" ? new Response(null,{status:405,headers:{"Cache-Control":"private, no-store","Allow":"GET"}}) : fixed(405,"method_not_allowed");
      const event={httpMethod:request.method,path:url.pathname,headers:Object.fromEntries(request.headers)};
      const store=makeStore({name:authKv.storeNameForEnv(),consistency:"strong"});
      return await authKv.withRequestStore(store,async()=>{
        const g=await guard(event,{permissionKey:"api-owner-progress:GET"});
        if(!g?.ok)return fixed(g?.response?.statusCode===403?403:401,"access_denied");
        if(g.bypass||!g.session)return fixed(401,"access_denied");
        if(g.user?.role!=="owner"||g.session.roleSnapshot!=="owner"||g.session.purpose!=="full")return fixed(403,"access_denied");
        const binding=await makeStore({name:STORE,consistency:"strong"}).get(KEY,{type:"json",consistency:"strong"});
        if(binding?.version!==1||typeof binding?.ownerId!=="string"||!/^usr_[a-zA-Z0-9_-]+$/.test(binding.ownerId))return fixed(503,"unavailable");
        if(g.user.id!==binding.ownerId||g.session.userId!==binding.ownerId)return fixed(403,"access_denied");
        const data=await makeStore({name:STOCK_STORE,consistency:"strong"}).get(STOCK_KEY,{type:"json",consistency:"strong"});
        if(!Array.isArray(data?.rows)||!Array.isArray(data?.comparison?.rows)||typeof data?.source!=="string")return fixed(503,"unavailable");
        return new Response(JSON.stringify(data),{status:200,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
      });
    } catch {return fixed(503,"unavailable");}
  };
}
export default createNativeHandler();
