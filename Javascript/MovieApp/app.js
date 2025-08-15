
let input = document.querySelector("input");
let btn = document.querySelector("button");
let list = document.querySelector("#list");

btn.addEventListener('click',function(){
    let searchText = input.value;
     fetchData(searchText); //change
    input.value = " ";
})

 async function fetchData(searchText){
    try{
         await axios.get(` https://api.tvmaze.com/search/shows?q=${searchText}`)
   .then((response)=>{
    console.log(response.data)
    manipulateDom(response.data);
   })

    }catch(error){
        console.log(error)
    }
  
}

function manipulateDom(datas){
    //clear old results
list.innerHTML = " ";

datas.forEach(data=>{
    let figure = document.createElement('figure');
     
    let imgsrc = data.show.image ?
    data.show.image.original : "https://via.placeholder.com/210x295?text=No+image";
    let genere = data.show.genres.length ? data.show.genres[0]: "N/A";

figure.innerHTML =
        `<img src="${imgsrc}" alt = "show Image">
        <h2>gener: ${genere} </h2>
         <h3> Title: ${data.show.name} </h3>
        `; 
    list.appendChild(figure);
});
}





