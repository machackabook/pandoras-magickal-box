#!/usr/bin/env node
/**
 * PANDORA'S MAGICKAL BOX v0.1.0
 * Validates local extension manifests without evaluating untrusted code.
 * Run: node box.mjs --self-test
 */
import { isAbsolute, normalize, relative, resolve, sep } from "node:path";
export class PandoraBox {
  constructor(root=process.cwd()) { this.root=resolve(root); this.extensions=new Map(); }
  register(manifest) {
    if(!manifest || typeof manifest.id!=="string" || !/^[a-z][a-z0-9-]{1,48}$/.test(manifest.id)) throw new Error("invalid extension id");
    if(this.extensions.has(manifest.id)) throw new Error("duplicate extension id");
    if(typeof manifest.version!=="string" || typeof manifest.entry!=="string") throw new Error("version and entry are required");
    const target=resolve(this.root,normalize(manifest.entry));
    const rel=relative(this.root,target);
    if(isAbsolute(rel)||rel===".."||rel.startsWith(".."+sep)) throw new Error("extension entry escapes registry root");
    const record=Object.freeze({id:manifest.id,version:manifest.version,entry:rel,capabilities:[...(manifest.capabilities??[])]});
    this.extensions.set(record.id,record); return record;
  }
  list() { return [...this.extensions.values()]; }
  resolve(id) { const item=this.extensions.get(id); if(!item) throw new Error("extension not registered"); return resolve(this.root,item.entry); }
}
if(process.argv.includes("--self-test")){
  const box=new PandoraBox("/tmp/pandora");
  box.register({id:"sample-plugin",version:"0.1.0",entry:"plugins/sample.mjs",capabilities:["read-state"]});
  let blocked=false;try{box.register({id:"escape-plugin",version:"1",entry:"../../etc/passwd"});}catch{blocked=true;}
  if(!blocked||box.list().length!==1)throw new Error("box self-test failed");
  console.log("PANDORAS_BOX_SELF_TEST=PASS",JSON.stringify(box.list()));
}