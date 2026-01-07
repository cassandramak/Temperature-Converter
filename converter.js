function convertTemp() { /*Defining a function so that an action is performed when the 'Convert' button is clicked */
      const temp = parseFloat(document.getElementById("temperature").value); /*The user's input that will be converted will be stored in a variable named 'temp'*/
      const unit = document.getElementById('unit').value;

      if (isNaN(temp)) { /*The user will convert either to celsius or to fahrenheit via the same button, so a conditional is needed*/
        document.getElementById("result").innerHTML = "Please enter a valid number."; /*If the user inputs nothing or a value that's not a number, this message is displayed*/
        return;
      }

      if (unit === 'celsiusToFahrenheit') {
        convertToFahrenheit(temp); /*If the user selects 'Celsius to Fahrenheit' in the drop-down menu, the function 'convertToFahrenheit(temp)' will be called when the 'Convert' button is clicked*/
      } else if (unit === 'fahrenheitToCelsius') {
        convertToCelsius(temp); /*If the user selects 'Fahrenheit to Celsius' in the drop-down menu, the function 'convertToCelcius(temp)' will be called when the 'Convert' button is clicked*/
      }
    }

    function convertToFahrenheit(temp) { /*Defining the function 'convertToFahrenheit(temp)' so that it knows what to do when called*/
      document.getElementById("result").innerHTML = `${temp}°C is ${(temp * 1.8 + 32).toFixed(2)}°F`; /*Mathematical formula for converting from celsius to fahrenheit*/
    }

    function convertToCelsius(temp) { /*Defining the function 'convertToCelsius(temp)' so that it knows what to do when called*/
      document.getElementById("result").innerHTML = `${temp}°F is ${((temp - 32) / 1.8).toFixed(2)}°C`; /*Mathematical formula for converting from fahrenheit to celsius*/
    }