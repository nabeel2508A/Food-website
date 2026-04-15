document.addEventListener("DOMContentLoaded", () =>{
    function counter (id, start ,end, duration){
        let obj = document.getElementById(id),
        current = start,
        range = end-start,
        increment = end> start ? 1 : -1,
        stop = Math.abs(Math.floor(duration / range)),
        timer = setInterval(() =>{
            current += increment ;
            obj.textContent = current;
            if(current == end){
                clearInterval(timer);
            }
        }, stop);

    }
    counter("count1", 0,1235,3000);
    counter("count2", 100,5784,3000);
    counter("count3", 0,1200,3000);
    counter("count4", 0,9835,3000);
});

let navBar = document.querySelector('.nav-link');
let navCollapse = document.querySelector('.navbar-collapse.collapse');
navBar.forEach(function(a){
    a.addEventListener("click",function(){
        navCollapse.classList.remove("show");
    })
})