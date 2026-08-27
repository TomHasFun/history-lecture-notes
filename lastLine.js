// lastLine.js
//

function writeLastDateModified () {
  var str =  "Last modified on " + document.lastModified;
  var lastLineElement = document.getElementById("last_line");
  lastLineElement.textContent = str;
  // document.getElementById("last_line").innerHTML = str;
}

document.addEventListener("DOMContentLoaded", writeLastDateModified); 


   
//<script src="../lastLine.js"></script>
//<h4> id="last_line"</h4>