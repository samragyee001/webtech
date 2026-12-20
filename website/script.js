// for(let i=0;i<10;i++){
//     document.write(i+"<br>")
// }
// i=20;
// while(i>0){
//     document.write(i+" ");
//     i--;
// }
// j=1;
// do{
//     document.write(j+"");
//     j++;
// }while(i<10);

let num=1
for(let i=1;i<=4;i++){
    document.write("<div>");
    for(let j=1;j<=4;j++){
        if(num%5==0){
            document.write("<div class='r_box' id='box'>"+num+"</div>");
    
        }else{
            document.write("<div class='g_box' id='box'>"+num+"</div>");
        }
        num++;
    }
    document.write("</div>");
}