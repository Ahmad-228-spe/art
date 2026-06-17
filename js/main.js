function showMessage() {

    const tips = [
        "اشرب ما لا يقل عن 8 أكواب ماء يومياً.",
        "مارس الرياضة لمدة 30 دقيقة يومياً.",
        "احرص على النوم من 7 إلى 8 ساعات.",
        "تناول الخضروات والفواكه بشكل منتظم.",
        "قم بإجراء الفحوصات الدورية لصحتك."
    ];

    const randomTip =
        tips[Math.floor(Math.random() * tips.length)];

    document.getElementById("tipBox").innerHTML =
        randomTip;
}