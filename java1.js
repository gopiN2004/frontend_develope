//comparison
a=10
b="10"
document.write("<br> The values are ",a<=b)
//for loop
//
function z(){
for(a=0;a<=10;a++){
  document.write("<br>hello and welcome to all")
}
 } z()
 if(2>3)
 {
  document.write("<br>first value is greater")
 }
 else{
  document.write("<br>second value is greater")
 }
 var username=prompt("enter the user name")
 var password=prompt("enter the password")
 if (username=="admin"&&password==123)
 {document.write("<br>you are logged in")
}else if(username=="admin"||password==123){
  document.write("<br>invalid user id or password")
}
 else{
 document.write("<br>eneter the correct crenntails")
 }
 //array
 let myarray=["a",1,314.7,false,1]
// {document.write("<br>the values of my arrays",myarray)}
for(var i=0;i<myarray.length;i++){
  document.write(myarray[i],"<br>")
}
