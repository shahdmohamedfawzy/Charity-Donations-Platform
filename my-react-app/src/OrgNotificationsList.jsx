import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";


import ArrowForwardIcon from '@mui/icons-material/ArrowForward';


export default function NotificationBox() {
  // Example list of driver names
  const driverList = ["Ahmed", "Khaled", "Mohammed", "Yassin"];
  


  return (
    <div>
      <List sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
        {driverList.map((driverName, index) => (
          <ListItem
            key={index}
            disableGutters
            secondaryAction={
              
              <Link to="/TrackOrg"><Button className="button-org" sx={{color:'orangered'}} ><ArrowForwardIcon/></ Button></Link>
              
            }
          >
            <ListItemText
              primary={`A Donor ,${driverName}, wants to fulfill your request`}
            />
          </ListItem>
        ))}
      </List>

    </div>
  );
}

