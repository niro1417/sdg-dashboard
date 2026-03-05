const ctx=document.getElementById("sdgChart");

new Chart(ctx,{
type:"bar",
data:{
labels:["SDG1","SDG2","SDG3","SDG4","SDG5"],
datasets:[{
label:"Progress %",
data:[78,70,63,62,55]
}]
}
});


function getLocation(){

navigator.geolocation.getCurrentPosition(function(position){

document.getElementById("location").innerHTML=
"Latitude: "+position.coords.latitude+
"<br>Longitude: "+position.coords.longitude

})

}


document.getElementById("photoUpload").addEventListener("change",function(){

const gallery=document.getElementById("gallery")

let reader=new FileReader()

reader.onload=function(e){

let img=document.createElement("img")
img.src=e.target.result

gallery.appendChild(img)

}

reader.readAsDataURL(this.files[0])

})