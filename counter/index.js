let pointsH=document.getElementById("pointA")
let pointsG=document.getElementById("pointB")
let perio=document.getElementById("period-el")
let restartEl=document.getElementById("restart-el")
let homeScore = 0;
let guestScore = 0;
let period=1;
function add1A()
{
    homeScore+=1
    pointsH.textContent=homeScore
}
function add2A()
{
    homeScore+=2
    pointsH.textContent=homeScore
}
function add3A()
{
    homeScore+=3
    pointsH.textContent=homeScore
}
function add1C()
{
    period+=1
    perio.textContent=period
}
function sub1C()
{
    if(period>=1)
    {
        period-=1
        perio.textContent=period
    }
}
function add1B()
{
    guestScore+=1
    pointsG.textContent=guestScore
}
function add2B()
{
    guestScore+=2
    pointsG.textContent=guestScore
}
function add3B()
{
    guestScore+=3
    pointsG.textContent=guestScore
}
function restart()
{
    guestScore=0;
    homeScore=0;
    period=1;
    pointsG.textContent=guestScore
    pointsH.textContent=homeScore
    perio.textContent=period
}
