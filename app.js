// const mobileData = {
//       Samsung: ["Galaxy S21", "Galaxy Note 20", "Galaxy A52"],
//       Apple: ["iPhone 12", "iPhone 13", "iPhone SE"],
//       Xiaomi: ["Redmi Note 10", "Mi 11", "Poco X3"]
//     };

//     document.getElementById("brand").addEventListener("change", function () {
//       let brand = this.value;
//       let modelDropdown = document.getElementById("model");

//       // Clear old options
//       modelDropdown.innerHTML = '<option value="">-- Select Model --</option>';

//       if (brand && mobileData[brand]) {
//         mobileData[brand].forEach(function (model) {
//           let option = document.createElement("option");
//           option.value = model;
//           option.text = model;
//           modelDropdown.appendChild(option);
//         });
//       }
//     });

//     function showSelection() {
//       let brand = document.getElementById("brand").value;
//       let model = document.getElementById("model").value;
//       let result = document.getElementById("result");

//       if (brand && model) {
//         result.innerHTML = `You selected: <b>${brand}</b> - <b>${model}</b>`;
//       } else {
//         result.innerHTML = "Please select both brand and model.";
//       }
//     }
 