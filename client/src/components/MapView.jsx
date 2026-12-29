import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const MapView = () => {

 return(

<MapContainer center={[28.6139,77.2090]} zoom={13} style={{height:"300px"}}>

<TileLayer
 url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>

<Marker position={[28.6139,77.2090]} />

</MapContainer>

 );

};

export default MapView;