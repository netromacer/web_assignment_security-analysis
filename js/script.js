/* Function that is used to check the local storage */
function check_local_storage()
{
    /* Gets the item in the local storage values and stores as variable */
    const username = localStorage.getItem("username")
    var theme = localStorage.getItem("theme");

    /* Checks if the theme is light */
    if (theme == "light")
    {
        /* Turns page into a light theme */
        document.body.setAttribute("data-theme", "light");
    }

    /* Checks if the theme is dark */
    else if (theme == "dark")
    {
        /* Turns page into a dark theme */
        document.body.setAttribute("data-theme", "dark");
    }

    /* Checks if a username does exist */
    if (username.length > 0)
    {
        /* Greets the user with their name if username does exist */
        document.getElementById("heading").innerHTML = "Hello " + username + "!";
    }
}

/* Function that allows a togglable theme */
function toggle_theme() 
{
    
    /* Checks if the theme is dark */
    if (document.body.getAttribute("data-theme") == "dark")
    {
        /* Turns page into a light theme and sets the value of theme to light */
        document.body.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");
    }

    /* Checks if the theme is light */
    else
    {
        /* Turns page into a dark theme and sets the value of theme to dark */
        document.body.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
    }
}

/* Function that changes image into a flying raven */
function raven_button_fly()
{
    /* Changes HTML elements to display correct image, caption and source-url */
    document.getElementById('raven').src = "https://cdn.pixabay.com/photo/2016/02/15/23/30/raven-1202328_960_720.jpg";
    document.getElementById("caption").innerHTML = "Photo of a flying raven.";
    document.getElementById("source-url").innerHTML = "Source:https://pixabay.com/photos/raven-flying-black-blue-animal-1202328/ Photographer: hjorleifur";
}

/* Function that changes image into a raven sitting on a tree */
function raven_button_tree()
{
    /* Changes HTML elements to display correct image, caption and source-url */
    document.getElementById('raven').src = "https://live.staticflickr.com/4822/32596239438_7259bffbd9_b.jpg";
    document.getElementById("caption").innerHTML = "Photo of a raven chilling on a tree.";
    document.getElementById("source-url").innerHTML = "Source:https://www.flickr.com/photos/16520061@N08/32596239438 Photographer: David Cook";
}

/* Function that assist in getting username if exist */
function username()
{
    /* Uses url search parameters to get the username */
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const user = urlParams.get("user_name")

    /* Checks if username exist */
    if (user.length == 0) 
    {
        /* Will only display "Hello!" if user does not exist */
        document.getElementById("heading").innerHTML = "Hello!";
    }

    /* Will display "Hello {username}" if a user does exist and stores a value of the user in the username local storage */
    else if (user.length > 0)
    {
        document.getElementById("heading").innerHTML = "Hello " + user + "!";
        localStorage.setItem("username", user);
    }
}

/* Function that displays the clock */
function clock() 
{
    /* Uses a set interval to get current time */
    setInterval( function(){

        /* Sets variables to the current date */
        var date = new Date();

        /* Sets variables to the current day of month, month, year and time */
        var displayDate = date.getDate();
        var displayMonth = (date.getMonth() + 1);
        var displayYear = date.getFullYear();
        var displayTime = date.toLocaleTimeString();

        /* Diplays the current date and time in the html header */
        document.getElementById('clock').innerHTML = displayDate + "/"  + displayMonth  + "/" + displayYear +" " + displayTime;

        /* Sets the interval to be 1 second */
    }, 1000); 
}

function add_goal()
{
    var a = document.getElementById("list");
    var candidate = document.getElementById("candidate");
    var li = document.createElement("li");
    li.setAttribute('id', candidate.value);
    li.appendChild(document.createTextNode(candidate.value));
    a.appendChild(li);
}

function delete_goal()
{
    var a = document.getElementById("list");
    var candidate = document.getElementById("candidate");
    var item = document.getElementById(candidate.value);
    a.removeChild(item);
}


// Function that is used to both display username and get the current local storage at the same time when loading the page
function display()
{
    check_local_storage()
    username()
}

// An event listener that listens for when the clock function is onload
addEventListener("onload", clock());

addTaskBtn.addEventListener('click', add_goal())
