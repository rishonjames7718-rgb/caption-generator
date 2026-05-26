const captions = {
   savage: [
      "is too rare to be compared.",
      "is not special, just limited edition.",
      "earns respect, not asks for it."
   ],
   love: [
      "feels like home.",
      "is falling in love every day.",
      "makes love look real."
  ],
   aesthetic: [
      "is lost in his own vibe.",
      "lets silence speak.",
      "chases sunsets, not people."
 ],
  motivation: [
      "stays hungry and focused.",
      "turns dreams into reality.",
      "has no excuses, only results."
 ]
};

 function generateCaption() {
   
   let name = document.getElementById("username").value;
   
   if (name === "") {
     name = "Someone";
  }
 
  let mood = document.getElementById("mood").value;

 let randomIndex = Math.floor(Math.random() * captions[mood].length);
  let caption = captions[mood][randomIndex];

 
  document.getElementById("output").innerText = name + " " + caption;
}





 