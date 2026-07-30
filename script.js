*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Arial,sans-serif;
}

body{
background:linear-gradient(135deg,#000,#1a001a,#33001a);
color:white;
overflow:hidden;
height:100vh;
}

.screen{
position:absolute;
width:100%;
height:100%;
display:none;
justify-content:center;
align-items:center;
flex-direction:column;
text-align:center;
padding:20px;
}

.active{
display:flex;
}

#typing{
font-size:2rem;
color:#ff4d6d;
text-shadow:0 0 15px #ff4d6d;
}

#count{
font-size:8rem;
animation:zoom 1s infinite;
color:white;
}

@keyframes zoom{
0%{transform:scale(.5);}
50%{transform:scale(1.3);}
100%{transform:scale(1);}
}

.photo{
width:230px;
height:230px;
border-radius:50%;
object-fit:cover;
border:5px solid #ff4d6d;
box-shadow:0 0 30px #ff4d6d;
animation:heartbeat 1.5s infinite;
margin-bottom:20px;
}

@keyframes heartbeat{
0%{transform:scale(1);}
25%{transform:scale(1.08);}
50%{transform:scale(1);}
75%{transform:scale(1.08);}
100%{transform:scale(1);}
}

h1{
font-size:3rem;
margin:10px;
color:#ff4d6d;
}

h2{
margin:10px;
}

p{
font-size:20px;
line-height:35px;
max-width:700px;
margin-top:15px;
}

button{
padding:15px 35px;
margin-top:30px;
border:none;
border-radius:50px;
font-size:20px;
background:#ff4d6d;
color:white;
cursor:pointer;
transition:.3s;
box-shadow:0 0 20px #ff4d6d;
}

button:hover{
transform:scale(1.08);
}

.paper{
background:white
