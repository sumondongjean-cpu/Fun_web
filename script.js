function openLetter(type) {

    const title = document.getElementById("letterTitle");
    const text = document.getElementById("letterText");
    const popup = document.getElementById("popup");

    if (type === "happy") {
        title.innerHTML = "😊 Open when you're happy";
        text.innerHTML = `
        Seeing you happy makes me happy too. ❤️<br><br>
        Keep smiling because your happiness is contagious.
        Enjoy every little moment, celebrate your victories,
        and never stop being the wonderful person you are.
        `;
    }

    else if (type === "sad") {
        title.innerHTML = "😢 Open when you're sad";
        text.innerHTML = `
        John 14:27
  _"Peace I leave with you; my peace I give to you... Do not let your hearts be troubled, neither let them be afraid ️<br><br>
  Isaiah 41:10
  _"Fear not, for I am with you; be not dismayed, for I am your God; I will strengthen you, I will help you, I will uphold you with my righteous right hand.
        `;
    }

    else if (type === "stressed") {
        title.innerHTML = "😔 Open when you're stressed";
        text.innerHTML = `
        Matthew 11:28
"Come to me, all you who are weary and burdened, and I will give you rest."
        <br><br>
        1 Peter 5:7
"Cast all your anxiety on him because he cares for you.
        `;
    }

    else if (type === "motivation") {
        title.innerHTML = "💪 Open when you need motivation";
        text.innerHTML = `
        Philippians 4:13
I can do all things through Christ who strengthens me. 
        <br><br>
        Joshua 1:9
"Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go."
        `;
    }

    else if (type === "dinosaur") {
        title.innerHTML = "💕 Open when you're dinosaur";
        text.innerHTML = `
        James 1:19–20 
"Everyone should be quick to listen, slow to speak and slow to become angry, because human anger does not produce the righteousness that God desires."
        <br><br>
        Proverbs 15:1
"A gentle answer turns away wrath, but a harsh word stirs up anger."
       <br><br>
       Proverbs 16:32
"Better a patient person than a warrior, one with self-control than one who takes a city."
       <br><br>
       Colossians 3:13
"Bear with each other and forgive one another if any of you has a grievance against someone. Forgive as the Lord forgave you."
        `;
    }

    else if (type === "anytime") {
        title.innerHTML = "🌸 Open anytime";
        text.innerHTML = `
        Lamentations 3:22–23
"His compassions never fail. They are new every morning; great is your faithfulness."
       <br><br>
        Jeremiah 29:11
"'For I know the plans I have for you,' declares the Lord, 'plans to prosper you and not to harm you, plans to give you hope and a future.'"
        `;
    }

    popup.style.display = "flex";
}

function closeLetter() {
    document.getElementById("popup").style.display = "none";
}

window.onclick = function(event) {
    const popup = document.getElementById("popup");

    if (event.target === popup) {
        popup.style.display = "none";
    }
}