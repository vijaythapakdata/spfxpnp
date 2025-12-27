import * as React from 'react';
// import styles from './AccordianPnp.module.scss';
import { AccordianState } from '../../../Models/AccordianState';
import type { IAccordianPnpProps } from './IAccordianPnpProps';
// import { escape } from '@microsoft/sp-lodash-subset';
import AccordianService from '../../../AccordianServic/Service';
import { Accordion } from "@pnp/spfx-controls-react/lib/Accordion";
const AccordianPnp:React.FC<IAccordianPnpProps>=({siteurl,ListName})=>{
  const [items,setItems]=React.useState<AccordianState[]>([]);
  const [loading,setLoading]=React.useState<boolean>(true);

  // INIT Service
  React.useEffect(()=>{
    const service=new AccordianService(siteurl);
   const loadData=async()=>{
    try{
      const res=await service.getAccordianItems(ListName);
      setItems(res);
    }
    catch(err){
      console.error(err);
    }
    finally{
      setLoading(false);
    }
   };
   loadData();
   
  },[siteurl,ListName]);
  if(loading)<div>Loading .....</div>
  return(
    <>
    {items.map((item,index)=>(
      <Accordion
      key={index}
      title={item.Question}
      defaultCollapsed={true} 
      className="itemCell"
       collapsedIcon={"Rocket"} expandedIcon={"InkingTool"}
      >
        <div className='itemContent'>

          <div className='itemResponse'>{item.Response}</div>
          {item.Langue?.Title&&(
            <div className='itemIndex'>

              {`Langue :${item.Langue.Title}`}
            </div>
          )}
        </div>

      </Accordion>
    ))}
    </>
  )
}
export default AccordianPnp;
