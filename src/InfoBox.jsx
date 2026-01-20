import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

const InfoBox = ({ info }) => {
  const INIT_URL = 'https://images.unsplash.com/photo-1500740516770-92bd004b996e?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  
  return (
    <div className="InfoBox">
      <h2>App Info</h2>
      <div className="infoCard">
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image={INIT_URL}
          title="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {info.city}
          </Typography>
          <Typography variant="body2" component={"span"} sx={{ color: "text.secondary" }}>
           <p>Temperature: {info.temp}°C</p>
            <p>Feels Like: {info.feelsLike}°C</p>
            <p>Min Temperature: {info.tempMin}°C</p>
            <p>Max Temperature: {info.tempMax}°C</p>
            <p>Humidity: {info.humadity}%</p>
            <p><b>Weather Type is feel like that as the {info.weatherType}</b></p>
          </Typography>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default InfoBox;
