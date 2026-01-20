"use client";

import Grid from "@mui/material/Grid";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import TextField from "@mui/material/TextField";
import Image from "next/image";
import { use, useEffect, useState } from "react";

export default function Home() {
  const [rate, setRate] = useState<number>(1);
  const [isEuroCurrency, setIsEuroCurrency] = useState<boolean>(true);
  const [value, setValue] = useState<number>(0);
  const [convertedValue, setConvertedValue] = useState<number>();

  const convert = (value: number, rate: number) => {
    const val = value * rate
    console.log("converted val", val);
    return val;
  };


  function handleCurrencyChange(
    event: ChangeEvent<HTMLInputElement>,
    checked: boolean,
  ): void {
    console.log("checked", event.target.checked);
    setIsEuroCurrency(checked);
    
  }
  function handleChangeRate(
    event: React.ChangeEvent<HTMLInputElement>,
  ): void {

    setRate(event.target.value ? Number(event.target.value) : 1);
    
  }

  // useEffect(() => {
  //   // 1. Call the function immediately on component mount (optional, see note below)

  //   // 2. Set up the interval to run the function every 5000 milliseconds
  //   const intervalId = setInterval(() => {
  //     const max = 0.05
  //     const min = -0.05
  //     const randomValue = Math.random() * (max - min) + min;
  //     console.log("current value", value);
  //     console.log("randomValue", randomValue);
  //     setValue(value + 1);
      
  //   }, 3000);

  //   // 3. Return a cleanup function to clear the interval when the component unmounts
  //   return () => {
  //     clearInterval(intervalId);
  //   };
  // }, []); // 

  useEffect(() => {
    const convertedValue = convert(value, rate);
    setConvertedValue(convertedValue);
  }, [value, rate]);

  return (
    <main style={{  }}>
      <h1>Welcome to the Coding Game Cacib!</h1>
      
          <Stack
        direction="column"
        spacing={2}
        justifyContent="center"
        alignItems="center"
      >
        <TextField
          label="Value"
          variant="outlined"
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value ? Number(e.target.value) : 0)}
          slotProps={{
            input: {
              startAdornment: <InputAdornment position="end">{isEuroCurrency ? "EUR" : "USD"}</InputAdornment>,
            },
          }}
        />
        <div>
          USD
          <Switch
            checked={isEuroCurrency}
            onChange={handleCurrencyChange}
          ></Switch>
          EUR
        </div>
        <TextField
          label="Rate"
          variant="outlined"
          value={rate}
          onChange={handleChangeRate}
          type="number"
        />
      </Stack>
       
      
    </main>
  );
}
