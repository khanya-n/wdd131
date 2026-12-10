const keyboards = [
    {
        name: "Harpsichord",
        imageUrl: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fc%2Fc5%2FClavecin_flamand.png&f=1&nofb=1&ipt=1c88e98f891c951fa5d7ee9c3267d47be8750de8be1c5d40a3d24fae690dbae1&ipo=images",
        imageInfo: "A harpsichord",
        description: "This instrument looks similar to a piano and is smaller in size. Its keys are attached to hooks that pluck the strings inside the harpsichord. Playing it well requires technical precision and it is most well-known for being used in baroque instrumentals. It can only be played at a loud volume."
    },
    {
        name: "Piano",
        imageUrl: "https://images.pexels.com/photos/5427085/pexels-photo-5427085.jpeg",
        imageInfo: "A white piano",
        description: "The piano is a more modern reinvention of the harpsichord. Its keys are attached to hammers that hit the strings inside the piano to make sound. A standard piano has 88 keys and is typically played while seated. It was originally created to solve problems with dynamics in music because musicians were unable to control the volume of their music before its creation. It is used in many modern music styles."
    },
    {
        name: "Pipe Organ",
        imageUrl: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.7PoTcYFnPsJcOl4BVpTxqQHaHa%3Fr%3D0%26pid%3DApi&f=1&ipt=d7e562fef67561e66da76650b7ab74a5b5f88eb46e8c380aa16a0431252870da&ipo=images",
        imageInfo: "A pipe organ",
        description: "This is the first keyboard instrument invented and it has been around for over 2,000 years. It creates sound by having air pushed through many different pipes using pedals, while the keyboards and a series of stops open and close the pipes. The pipe organ is used in large venues as it is loud enough to be heard by everyone in attendance."
    },
    {
        name: "Synthesizer",
        imageUrl: "https://images.pexels.com/photos/14251577/pexels-photo-14251577.jpeg",
        imageInfo: "Synthesizers and additional modules",
        description: "A synthesizer produces a wide variety of sounds electronically as it uses internal computers to make sounds. It can also be connected to an external computer to create even more diverse sounds. Synthesizers need to be powered to function and have fewer keys than a piano. These are mostly used in pop and rock music."
    },
    {
        name: "Melodica",
        imageUrl: "https://images.pexels.com/photos/4090215/pexels-photo-4090215.jpeg",
        imageInfo: "A man playing the melodica",
        description: "This instrument was invented in the 1950s and was made popular in the reggae and ska music of the 1970s and '80s. It creates sound via blowing air through the top hole and pressing keys on the keyboard to stop specific openings."
    },
    {
        name: "Accordion",
        imageUrl: "https://images.pexels.com/photos/30302462/pexels-photo-30302462.jpeg",
        imageInfo: "A man playing the accordion",
        description: "This is a portable instrument that works by using air, stops and a keyboard to control the sound, while the instrument expands and contracts as air is moved in and out of it. Accordions are often used in traditional European dance music."
    },
    {
        name: "Harmonium",
        imageUrl: "https://images.pexels.com/photos/14477056/pexels-photo-14477056.jpeg",
        imageInfo: "A harmonium being played",
        description: "A harmonium works a bit similarly to the accordion but it is smaller and the air is pumped differently through the instrument. It looks like a small upright piano with two large pedals and the air is blown upwards through the instrument's reeds to make sounds. These sounds are then conttrolled by the keys. It has no stops to control and is a lot quiter and bulkier than the accordion."
    }
]

function writeDiv(instrument, div) {
    div.innerHTML = `<img src="${instrument.imageUrl}" alt="${instrument.imageInfo}" loading="lazy">
    <h3>${instrument.name}</h3>
    <p>${instrument.description}</p>`;
}

function showInstruments() {
    const instrumentPage = document.querySelector(".type-page");
    keyboards.forEach(instrument => {
        let instrumentDiv = document.createElement("div");
        instrumentDiv.classList.add("instrument");
        writeDiv(instrument, instrumentDiv);
        instrumentPage.appendChild(instrumentDiv);
    })
}

showInstruments();