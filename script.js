var questions = [
    {
      question: "What kind of break are you craving?",
      options: [
        { label: "Spa escape", hint: "Relaxing, indulgent and grown-up", result: "spa" },
        { label: "City break", hint: "Food, culture and atmosphere", result: "city" },
        { label: "Coastal getaway", hint: "Sea air and scenic walks", result: "coast" },
        { label: "Countryside stay", hint: "Cosy, rural and restorative", result: "country" }
      ]
    },
    {
      question: "Who are you travelling with?",
      options: [
        { label: "Solo", hint: "Easy, walkable and confidence-boosting", result: "city" },
        { label: "Partner", hint: "Romantic or relaxed weekend away", result: "spa" },
        { label: "Friends", hint: "Fun, lively and social", result: "city" },
        { label: "Dog", hint: "Flexible and scenic", result: "country" }
      ]
    },
    {
      question: "What matters most?",
      options: [
        { label: "Luxury feel", hint: "Boutique, polished, special", result: "spa" },
        { label: "Great food", hint: "Restaurants, bars, brunch", result: "city" },
        { label: "Views and walks", hint: "Scenery and slower days", result: "coast" },
        { label: "Cosy comfort", hint: "Fires, pubs and pretty places", result: "country" }
      ]
    }
  ];
  
  var results = {
    spa: {
      title: "A spa or wellness break is your best match",
      text: "You seem to want comfort, recharge time and a little indulgence.",
      url: "https://girlabouttravel.co.uk/?ga_exp=wellbeing-travel"
    },
    city: {
      title: "A stylish city break is your best match",
      text: "You want atmosphere, food and plenty to do.",
      url: "https://girlabouttravel.co.uk/?ga_exp=short-breaks"
    },
    coast: {
      title: "A coastal break would suit you beautifully",
      text: "You are leaning towards sea air, views and slower days.",
      url: "https://girlabouttravel.co.uk/?s=seaside"
    },
    country: {
      title: "A countryside escape is your best fit",
      text: "You want a scenic, cosy and restorative break.",
      url: "https://girlabouttravel.co.uk/?s=countryside"
    }
  };
  
  var currentQuestion = 0;
  var selectedAnswer = null;
  var answers = [];
  
  var questionEl = document.getElementById("question");
  var optionsEl = document.getElementById("options");
  var nextBtn = document.getElementById("nextBtn");
  var backBtn = document.getElementById("backBtn");
  var resultEl = document.getElementById("result");
  var resultTitleEl = document.getElementById("resultTitle");
  var resultTextEl = document.getElementById("resultText");
  var resultLinkEl = document.getElementById("resultLink");

  resultLinkEl.onclick = function (event) {
    var url = this.href;
    if (!url || url === "#") {
      return;
    }

    event.preventDefault();

    try {
      window.top.location.href = url;
    } catch (error) {
      window.open(url, "_blank", "noopener");
    }
  };
  
  function renderQuestion() {
    var q = questions[currentQuestion];
    var html = "";
    var i;
  
    selectedAnswer = null;
    nextBtn.disabled = true;
    questionEl.innerHTML = q.question;
    resultEl.hidden = true;
  
    for (i = 0; i < q.options.length; i++) {
      html += '<button type="button" class="option" data-index="' + i + '">';
      html += "<strong>" + q.options[i].label + "</strong>";
      html += "<span>" + q.options[i].hint + "</span>";
      html += "</button>";
    }
  
    optionsEl.innerHTML = html;
  
    var buttons = optionsEl.getElementsByTagName("button");
    for (i = 0; i < buttons.length; i++) {
      buttons[i].onclick = function () {
        var allButtons = optionsEl.getElementsByTagName("button");
        var j;
        for (j = 0; j < allButtons.length; j++) {
          allButtons[j].className = "option";
        }
        this.className = "option selected";
        selectedAnswer = parseInt(this.getAttribute("data-index"), 10);
        nextBtn.disabled = false;
      };
    }
  
    backBtn.style.visibility = currentQuestion === 0 ? "hidden" : "visible";
  }
  
  function showResult() {
    var counts = {};
    var i;
    var winner = "city";
    var max = 0;
  
    for (i = 0; i < answers.length; i++) {
      if (!counts[answers[i]]) {
        counts[answers[i]] = 0;
      }
      counts[answers[i]]++;
    }
  
    for (var key in counts) {
      if (counts[key] > max) {
        max = counts[key];
        winner = key;
      }
    }
  
    questionEl.innerHTML = "Your result";
    optionsEl.innerHTML = "";
    document.querySelector(".actions").style.display = "none";
  
    resultTitleEl.innerHTML = results[winner].title;
    resultTextEl.innerHTML = results[winner].text;
    resultLinkEl.href = results[winner].url;
    resultLinkEl.target = "_top";
    resultEl.hidden = false;
  }
  
  nextBtn.onclick = function () {
    answers.push(questions[currentQuestion].options[selectedAnswer].result);
  
    if (currentQuestion < questions.length - 1) {
      currentQuestion++;
      renderQuestion();
    } else {
      showResult();
    }
  };
  
  backBtn.onclick = function () {
    if (currentQuestion > 0) {
      currentQuestion--;
      answers.pop();
      renderQuestion();
    }
  };
  
  renderQuestion();
