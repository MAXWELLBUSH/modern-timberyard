document.getElementById("submitbtn").addEventListener("click" ,function(){
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("textarea").value.trim();
    
    document.getElementById("namewarning").style.display = "none";
    document.getElementById("emailwarning").style.display = "none";
    document.getElementById("messagewarning").style.display = "none";
    
    let isValid = true;
    if (!name) {
        document.getElementById("namewarning").style.display = "inline";
        isValid = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("emailwarning").style.display = "inline";
        isValid = false;
    }
    if (!message) {
        document.getElementById("messagewarning").style.display = "inline";
        isValid = false;
    
    }
    if (isValid) {
        alert("Form submitted successfully!");
    }
    });
 let answers = [];

    function nextQuestion(answer) {
      answers.push(answer);

      const quiz = document.getElementById('quiz');
      
      if (answers.length === 1) {
        quiz.innerHTML = `
          <div class="question">
            <p>2. What’s your budget?</p>
            <button onclick="nextQuestion('low')">Low</button>
            <button onclick="nextQuestion('medium')">Medium</button>
            <button onclick="nextQuestion('high')">High</button>
          </div>`;
      } else if (answers.length === 2) {
        quiz.innerHTML = `
          <div class="question">
            <p>3. What matters most to you?</p>
            <button onclick="nextQuestion('durability')">Durability</button>
            <button onclick="nextQuestion('aesthetics')">Aesthetics</button>
          </div>`;
      } else {
        showResult();
      }
    }

    function showResult() {
      const [project, budget, priority] = answers;
      let timber = "";

      // Simple logic for demo
      if (project === "furniture") {
        timber = (priority === "aesthetics") ? "Mahogany" : "Oak";
      } else if (project === "decking") {
        timber = (budget === "low") ? "Pine" : "Teak";
      } else {
        timber = (priority === "durability") ? "Oak" : "Pine";
      }

      document.getElementById('quiz').innerHTML = `
        <h2>Recommended Timber: ${timber}</h2>
        <p>Based on your choices, ${timber} is the best timber for your project.</p>
        <button onclick="restartQuiz()">Try Again</button>
      `;
    }

    function restartQuiz() {
      answers = [];
      document.getElementById('quiz').innerHTML = `
        <div class="question" id="q1">
          <p>1. What type of project are you doing?</p>
          <button onclick="nextQuestion('furniture')">Furniture</button>
          <button onclick="nextQuestion('decking')">Decking</button>
          <button onclick="nextQuestion('construction')">Construction</button>
        </div>`;
    }
    function calculateOrder() {
  const type = document.getElementById('timberType').value;
  const length = Number(document.getElementById('timberLength').value);
  const qty = Number(document.getElementById('timberQty').value);
  const code = document.getElementById('postalCode').value.trim();

  // Timber Prices
  const prices = { oak: 50, pine: 30, mahogany: 70 }; // per meter

  // Delivery Zones
  const deliveryZones = {
    "00100": 500,  // Nairobi
    "00200": 600,  // Example
    "00300": 700   // Example
  };

  // Calculate timber cost
  const timberCost = prices[type] * length * qty;

  // Calculate delivery cost
  let deliveryCostText;
  let deliveryCost = 0;
  if(deliveryZones[code]) {
    deliveryCost = deliveryZones[code];
    deliveryCostText = `Delivery Cost: KES ${deliveryCost}`;
  } else {
    deliveryCostText = "Delivery not available in your area.";
  }

  // Total Cost
  const totalCost = deliveryCost ? timberCost + deliveryCost : timberCost;

  // Display result
  document.getElementById('orderResult').innerHTML = `
    Timber Cost: KES ${timberCost}<br>
    ${deliveryCostText}<br>
    <strong>Total Estimate: KES ${totalCost}</strong>
  `;
}
const testimonials = [
  { text: "Excellent quality timber! Highly recommend.", author: "Jeffrey Dahmer" },
  { text: "Fast delivery and great customer service.", author: "Arsene Lupin" },
  { text: "Affordable prices and sturdy timber.", author: "Lil Uzi Wirtz" },
  { text: "definitely worth the money .", author: "Maxwell e beast" },
  { text: "Very satisfied with my purchase!", author: "Stone Cold Steve Austin" }
];

let index = 0;

function showTestimonial() {
  const testimonial = testimonials[index];
  document.getElementById('testimonialText').innerText = `"${testimonial.text}"`;
  document.getElementById('testimonialAuthor').innerText = `- ${testimonial.author}`;

  // Move to next testimonial
  index++;
   if(index >= testimonials.length) index = 0;
}

// Rotate every 5 seconds
setInterval(showTestimonial, 5000);




    let newDate = document.getElementById("myYear");
    let newYear = new Date().getFullYear();
    newDate.textContent = newYear;
    