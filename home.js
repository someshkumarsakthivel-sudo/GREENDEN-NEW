var menu1=document.getElementById("m")
var sidebar=document.getElementById("sidebar")
var close1=document.getElementById("close")

menu1.addEventListener("click",function(){
  sidebar.style.right=0
})

close1.addEventListener("click",function(){
  sidebar.style.right = "-50%"
})


////js for search

var input=document.getElementById("input")
var c=document.getElementById("p-box")
var plist=c.querySelectorAll("div")
console.log(plist)

input.addEventListener("keyup",function(){
      var enter=event.target.value.toUpperCase()
      console.log(enter)

      for(var i=0;i<plist.length;i++){

        var pname=plist[i].querySelector("h3").textContent

        if(pname.toUpperCase().indexOf(enter)<0){
          plist[i].style.display="none"
        }
        else
        {
          plist[i].style.display="block"

        }
      }

    })