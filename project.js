let users = [
    {
        name:"Riya Singh",
        pic:"https://images.unsplash.com/photo-1554564836-0d7c131c5f4a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDk4fHx8ZW58MHx8fHx8",
        bio: "Confidence level: Selfie with no filter",

    },
    {
        name:"Anjali Mehta",
        pic:"https://images.unsplash.com/photo-1517800249805-f3d51bd0b07f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D",
        bio: "Soft heart, strong mind, unstoppable vibe",

    },
    {
        name:"Aditi Singh",
        pic:"https://images.unsplash.com/photo-1552939080-1ccf12f50f75?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D",
        bio: "Creating my own sunshine every day",

    },
    {
        name:"Aliya Bhatt",
        pic:"https://images.unsplash.com/photo-1545662021-4f52953bd4dd?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "Not perfect, just original",

    },
    {
        name:"Avantika rajput",
        pic:"https://plus.unsplash.com/premium_photo-1668165257730-9c78b93b3f5f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGdpcmxzJTIwYWVzdGhldGljJTIwaW1hZ2VzfGVufDB8fDB8fHww",
        bio: "Smiling through everything",

    },
    {
        name:"Nishi Singh",
        pic:"https://images.unsplash.com/photo-1641193030363-ff5499786fea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDU3fHx8ZW58MHx8fHx8",
        bio: "She believed she could, so she did",

    },
    {
        name:"Ritika gupta",
        pic:"https://images.unsplash.com/photo-1606659639419-8e5374a18522?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z2lybHMlMjBhZXN0aGV0aWMlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D",
        bio: "Elegance is the only beauty that never fades",

    },
    {
        name:"Khushi",
        pic:"https://images.unsplash.com/photo-1634595477722-7bc68dd410fd?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z2lybHMlMjBhZXN0aGV0aWMlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D",
        bio: "Dream big, shine bigger",

    },
    {
        name:"Shreya",
        pic:"https://images.unsplash.com/photo-1535704882196-765e5fc62a53?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2lybHMlMjBhZXN0aGV0aWMlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D",
        bio: "Classy, sassy, and a bit smart-assy",

    },
];

function showUsers(arr){
    
    arr.forEach((user)=>{
        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.src = user.pic;
        img.classList.add("bg-img");

        const blurredLayer = document.createElement("div");
        blurredLayer.style.backgroundImage = `url(${user.pic})`;

        blurredLayer.classList.add("blurred-layer");

        const content = document.createElement("div");
        content.classList.add("content");

        const h3 = document.createElement("h3");
        h3.textContent = user.name;

        const p = document.createElement("p");
        p.textContent = user.bio;



        content.appendChild(h3);
        content.appendChild(p);


        card.appendChild(img);
        card.appendChild(blurredLayer);
        card.appendChild(content);


        document.querySelector(".cards").appendChild(card);




    });

}

showUsers(users);


let inp = document.querySelector(".inp");
inp.addEventListener("input",()=>{
    let newUsers = users.filter((user)=>{
        return user.name.startsWith(inp.value);

    });
    document.querySelector(".cards").innerHTML = "";
    showUsers(newUsers);

});