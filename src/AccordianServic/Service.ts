// import {Web} from "@pnp/sp/presets/all";
import {Web} from "@pnp/sp/presets/all";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import { AccordianState } from "../Models/AccordianState";
export default class AccordianService{
    private web:any;
    constructor(siteurl:string){
        this.web=Web(siteurl);

    }

    public async  getAccordianItems(ListName:string):Promise<AccordianState[]>{
        try{
            const items=await this.web.lists.getByTitle(ListName).items.select("Title","Question","Response","Langue/Title")
                .expand("Langue").orderBy("Created",false).get();
                return items;
            
        }
        catch(err){
            console.error("Error while fetching the items",err);
            throw err;
        }
    }
}