"use client";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import TextField from "@mui/material/TextField";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [rate, setRate] = useState<number>(1);
  const [isEuroCurrency, setIsEuroCurrency] = useState<boolean>(true);
  const [actualValue, setActualValue] = useState<number>(0);
  const [historyItems, setHistoryItems] = useState<any[]>([]);
  const [overrideConvertedValue, setOverrideConvertedValue] = useState<
    number | null
  >(null);
  const [overrideValue, setOverrideValue] = useState<number | null>(null);

  const convertedValue =
    overrideConvertedValue !== null
      ? overrideConvertedValue
      : actualValue * rate;

  const value = overrideValue !== null ? overrideValue : actualValue;

  function handleCurrencyChange(
    event: React.ChangeEvent<HTMLInputElement>,
    checked: boolean,
  ): void {
    setIsEuroCurrency(checked);
    if (!checked) {
      setOverrideConvertedValue(actualValue);
      setOverrideValue(convertedValue);
    } 
    else {
      setOverrideConvertedValue(null);
      setOverrideValue(null);
    }
  }
  function handleChangeRate(event: React.ChangeEvent<HTMLInputElement>): void {
    setRate(Number(event.target.value));
  }

  // useEffect(() => {
  //   const intervalId = setInterval(() => {
  //     const max = 0.05
  //     const min = -0.05
  //     const randomValue = (Math.random() * (max - min) + min).toFixed(2);
  //     console.log("current value", value);
  //     console.log("randomValue", randomValue);
  //     setValue(value + randomValue);

  //   }, 3000);

  //   return () => {
  //     clearInterval(intervalId);
  //   };
  // }, []); //

  useEffect(() => {
    
    const items = {
      value: actualValue,
      currency: isEuroCurrency ? "EUR" : "USD",
      convertedValue: convertedValue,
    };

    setHistoryItems((prevItems) => [...prevItems, items]);
  }, [convertedValue, isEuroCurrency, actualValue]);

  const historyItemsWidget = historyItems.map((item, index) => (
    <li key={index}>
      {item.value} {item.currency} = {item.convertedValue}{" "}
      {item.currency === "EUR" ? "USD" : "EUR"}
    </li>
  ));
  return (
    <main style={{}}>
      <h1>EUR/USD Currency Converter</h1>
      <Stack
        spacing={4}
        direction="column"
        justifyContent="center"
        alignItems="center"
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          spacing={2}
        >
          <TextField
            label="Value"
            variant="outlined"
            type="text"
            inputMode="numeric"
            value={value}
            onChange={(e) => {
              console.log(e.target.value);
              setOverrideValue(null); 
              setOverrideConvertedValue(null);
              setActualValue(e.target.value ? Number(e.target.value) : 0);
            }}
            inputProps={{ style: { fontSize: 75 } }} // Large font size
            InputLabelProps={{ style: { fontSize: 75 } }}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    {isEuroCurrency ? "EUR" : "USD"}
                  </InputAdornment>
                ),
              },
            }}
          />
          <Stack
            direction="column"
            spacing={2}
            justifyContent="center"
            alignItems="center"
            useFlexGap
            sx={{ flexWrap: "wrap" }}
          >
            <Switch
              checked={isEuroCurrency}
              onChange={handleCurrencyChange}
            ></Switch>
            <TextField
              label="Rate"
              variant="outlined"
              value={rate}
              onChange={handleChangeRate}
              type="number"
              inputMode="numeric"
              size="small"
              sx={{
                width: "50px",
                // Hide arrows for Chrome, Safari, Edge, Opera
                "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button":
                  {
                    display: "none",
                  },
                // Hide arrows for Firefox
                "& input[type=number]": {
                  MozAppearance: "textfield",
                },
              }}
            />
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="center"
              spacing={8}
            >
              {isEuroCurrency ? "EUR" : "USD"}
              <ArrowForwardIcon />
              {!isEuroCurrency ? "EUR" : "USD"}
            </Stack>
          </Stack>
          <TextField
            label="Converted Value"
            variant="outlined"
            type="text"
            inputMode="numeric"
            InputLabelProps={{ shrink: true, style: { fontSize: 75 } }}
            value={convertedValue}
            inputProps={{ style: { fontSize: 75 } }} // Large font size
            slotProps={{
              input: {
                readOnly: true,

                endAdornment: (
                  <InputAdornment position="end">
                    {!isEuroCurrency ? "EUR" : "USD"}
                  </InputAdornment>
                ),
              },
            }}
          />
        </Stack>
        <h3>History</h3>
        <Button onClick={() => setHistoryItems([])} size="small">
          Clear History
        </Button>
        <ul>{historyItemsWidget}</ul>
      </Stack>
    </main>
  );
}
