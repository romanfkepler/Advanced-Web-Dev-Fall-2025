/*    JavaScript 7th Edition
      Chapter 3
      Project 03-02

      Application to generate a slide gallery
      Author: Roman Kepler
      Date:   21 September 2025
      AI Level: 0

      Filename: project03-02.js
*/

let captions = new Array(14);
captions[0]="Onion";
captions[1]="Garlic";
captions[2]="Ginger"; 
captions[3]="Potato"; 
captions[4]="Waterlily apparently?"; 
captions[5]="Lotus also counts too";
captions[6]="Also cattails??????";
captions[7]="Horseradish";
captions[8]="Parsnip";
captions[9]="Radish";
captions[10]="Taro";
captions[11]="Yam";
captions[12]="Burdock";
captions[13]="Carrot";

let htmlCode = "";
for (let i = 0; i < captions.length; i++) {
      htmlCode += "<figure> <img alt='' src='slide" + i + ".jpg' /> <figcaption>" + captions[i] + "</figcaption> </figure>";
}

gallery.innerHTML = htmlCode;