const animeList = [{
        name: "Naruto Uzumaki",
        series: "Naruto",
        image: "naurto.jpg",
        background: "#fdd835",
        description: "Naruto Uzumaki is a ninja from the Hidden Leaf Village. He dreams of becoming Hokage to earn the respect of everyone. He possesses the powerful Nine-Tailed Fox sealed within him."
    },
    {
        name: "Monkey D. Luffy",
        series: "One Piece",
        image: "luffy.jpg",
        background: "#439eff",
        description: "Luffy is the captain of the Straw Hat Pirates. He gained rubber powers after eating a Devil Fruit. His goal is to become the Pirate King."
    },
    {
        name: "Tanjiro Kamado",
        series: "Demon Slayer",
        image: "Tanjiro.jpg",
        background: "#81c784",
        description: "Tanjiro is a kind-hearted demon slayer. He fights to turn his sister Nezuko back into a human. His Water Breathing techniques are extremely powerful."
    },
    {
        name: "Sung Jin-Woo",
        series: "Solo Leveling",
        image: "sung-jinwoo.jpg",
        background: "#1c1c2e",
        description: "Sung Jin-Woo starts as the weakest hunter. He gains a mysterious system that allows him to level up. He becomes one of the strongest beings in existence."
    },
    {
        name: "Gojo Satoru",
        series: "Jujutsu Kaisen",
        image: "gojo.jpg",
        background: "#efefef",
        description: "Gojo is the strongest sorcerer in Jujutsu High. He possesses the Limitless technique and Six Eyes. His Infinity ability makes him nearly untouchable."
    },
    {
        name: "Yuji Itadori",
        series: "Jujutsu Kaisen",
        image: "yuji.jpg",
        background: "#ec91e1",
        description: "Yuji becomes the vessel of Sukuna after swallowing a cursed finger. He joins Jujutsu High to fight curses. Despite his power, he remains kind and selfless."
    },
    {
        name: "Denji",
        series: "Chainsaw Man",
        image: "denji.jpg",
        background: "#ff6f00",
        description: "Denji merges with his chainsaw devil Pochita. He becomes Chainsaw Man and works as a devil hunter. His simple dreams hide his tragic past."
    },
    {
        name: "Saitama",
        series: "One Punch Man",
        image: "saitama.jpg",
        background: "#fa1010",
        description: "Saitama is a hero for fun. He trained so hard that he became unbeatable. He defeats enemies with a single punch."
    },
    {
        name: "Izuku Midoriya",
        series: "My Hero Academia",
        image: "izuku.jpg",
        background: "#3c612a",
        description: "Izuku was born without a Quirk in a superpowered world. He inherits One For All from All Might. He trains to become the greatest hero."
    }
];

function generateAnime() {
    const randomIndex = Math.floor(Math.random() * animeList.length);
    const selected = animeList[randomIndex];

    const img = document.getElementById("animeImage");
    const name = document.getElementById("animeCharName");
    const series = document.getElementById("animeSeries");
    const desc = document.getElementById("animeDescription");

    img.src = selected.image;
    img.style.display = "block";
    name.textContent = selected.name;
    series.textContent = selected.series;
    desc.textContent = selected.description;

    document.body.style.backgroundColor = selected.background;
}