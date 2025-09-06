import { Map, Marker, ZoomControl } from "pigeon-maps";

function VisitorsMap({data, isMobile}) {

    console.log("map: ", data);

    return (
        <Map 
            height={400} 
            width={isMobile? "350px":"100%"}
            defaultZoom={2} 
            defaultCenter={[+data[0].latitude, +data[0].longitude]}
            minZoom={2}
        >
            <ZoomControl/>
            {data.map((e, k) => (
                <Marker key={k} width={40} anchor={[+e.latitude, +e.longitude]}/>
            ))}
            
        </Map>  
    );
}

export default VisitorsMap;