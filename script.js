
let currentnasheed = new Audio()
let nasheeds
function formatTime(seconds) {
    if (isNaN(seconds) || seconds === Infinity) return "00:00"; // safety check
    seconds = Math.floor(seconds); // remove decimals
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

async function getnasheeds() {

    let a = await fetch("http://127.0.0.1:5500/nasheeds/")
    let response = await a.text()
    let div = document.createElement("div")
    div.innerHTML = response
    let as = div.getElementsByTagName("a")
    let nasheeds = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            nasheeds.push(element.href.split("/nasheeds/")[1])
        }
    }
    return nasheeds
}


const playnasheed = (track, pause = true) => {
    currentnasheed.src = "/nasheeds/" + track
    currentnasheed.currentTime = 0;
    document.querySelector(".circle").style.left = "0%";

    if (!pause) {
        currentnasheed.play()
        play.src = "pause-line.png"
    }
    else {
        play.src = "play-circle-line.png";
    }
    document.querySelector(".nasheedinfo").innerHTML = decodeURIComponent(track)
    document.querySelector(".nasheedtime").innerHTML = "00:00 / 00:00"
}


async function main() {


    //get the list of all the nasheeds
    nasheeds = await getnasheeds()
    playnasheed(nasheeds[0], true)
    //show all the nasheeds in the playlist
    let nasheedUL = document.querySelector(".nasheedlist").getElementsByTagName("ul")[0]
    for (const nasheed of nasheeds) {
        nasheedUL.innerHTML = nasheedUL.innerHTML + `<li><img class="invert" src="music-2-line.png" alt="" height="30px">
                            <div class="info">
                            <div> ${decodeURIComponent(nasheed).replace(".mp3", "")}</div>
                                <div>Fahad</div>
                            </div>
                            <div class="playnow">
                            <span>Play Now</span>
                                <img class="invert" src="play-circle-line.png" alt="">
                                </div></li>`;

    }

    //attach an eventlistener to each nasheed

    Array.from(document.querySelector(".nasheedlist").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            let trackName = e.querySelector(".info").firstElementChild.innerHTML.trim()
            let encodedTrack = encodeURIComponent(trackName + ".mp3")
            playnasheed(encodedTrack)
        })
    })
    //attach an eventlistener to play, previous and next

    play.addEventListener("click", () => {
        if (currentnasheed.paused) {
            currentnasheed.play()
            play.src = "pause-line.png"
        }
        else {
            currentnasheed.pause()
            play.src = "play-circle-line.png"
        }
    })

    //listen for timeupdate event
    currentnasheed.addEventListener("timeupdate", () => {
        document.querySelector(".nasheedtime").innerHTML = ` ${formatTime(currentnasheed.currentTime)}/
        ${formatTime(currentnasheed.duration)}`
        document.querySelector(".circle").style.left = (currentnasheed.currentTime / currentnasheed.duration) * 100 + "%"
    }
    )

    // add an event listener to seekbar
    document.querySelector(".seekbar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100
        document.querySelector(".circle").style.left = percent + "%";
        currentnasheed.currentTime = ((currentnasheed.duration) * percent) / 100

    })

    //add an event listener for menu
    document.querySelector(".menu").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0px"
    })


    //add an event listener for close
    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-100%"
    })

    //add an event listener to previous
    previous.addEventListener("click", () => {
        let index = nasheeds.indexOf(currentnasheed.src.split("/").slice(-1)[0])
        if ((index - 1) >= 0) {
            playnasheed(nasheeds[index - 1])
        }
    })
    //add an event listener to next
    next.addEventListener("click", () => {
        let index = nasheeds.indexOf(currentnasheed.src.split("/").slice(-1)[0])
        if ((index + 1) < nasheeds.length) {
            playnasheed(nasheeds[index + 1])
        }
    })
}
main()



