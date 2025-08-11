import {Card, Typography, CardContent} from '@mui/material';

export default function WeatherCard({weather}) {
  //const arr=["Temperature","Humidity","Condition","Windspeed"];
    const { temp_c, humidity, condition, wind_kph } = weather.current;
    
const data = [
    { label: "Temperature (°C)", value: temp_c },
    { label: "Humidity (%)", value: humidity },
    { label: "Condition", value: condition.text },
    { label: "Wind Speed (kph)", value: wind_kph },
    ];

  return (
    <>
    {data.map((item,index)=>(      
        <Card className='weather-card' key={index} sx={{ maxWidth: 345, margin: 2 }}>
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                      {item.label}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      {item.value}
                    </Typography>
                  </CardContent>
                </Card>
    )
    )}
    </>
    
  );
}


