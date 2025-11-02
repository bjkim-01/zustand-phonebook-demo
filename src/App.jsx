import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Grid } from "@mui/material";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
// or 
// import Grid from "@mui/material/Unstable_Grid2";

function App() {
  return (
    <div className="app">
      <h1>연락처 앱</h1>

      <Grid container spacing={2}>
        <Grid  
          size={4} 
          sx={{ border: "1px solid #ddd", padding: 2, height: "500px" }}
        >
          <ContactForm />
        </Grid>

        <Grid  
          size={8} 
          sx={{ border: "1px solid #ddd", padding: 2 }}
        >
          <ContactList />
        </Grid>
      </Grid>
    </div>
  );
}


export default App;
