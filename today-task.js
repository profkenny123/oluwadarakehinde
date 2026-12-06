window.TODAY_TASK = {
  date: '2026-12-06',
  title: 'Share Peter Obi’s Kwara pledge: pursue kidnappers into the bush — 41 days to election',
  desc: 'With 41 days to the 16 January 2027 election, today’s task is to share Peter Obi’s message from the Ilorin/Kwara town hall: he will pursue kidnappers into the bush, unite Nigeria across faiths, prioritise production, education and end corruption. Pair it with Oluwadara Kehinde (Akan)’s local agenda for security of livelihoods, youth empowerment and rural welfare in Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile2.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '41 DAYS TO ELECTION — PURSUE KIDNAPPERS INTO THE BUSH',
      '',
      'Peter Obi in Ilorin, Kwara: If anyone kidnaps anybody and rushes into the bush, we will go inside the bush with the person.',
      'We will unite Nigeria — Christian and Muslim leadership, competence, character and compassion. Move from consumption to production. Free education. End corruption.',
      '',
      'Locally, support Oluwadara Kehinde (Akan), NDC candidate for Yewa North / Imeko-Afon.',
      'His agenda: Education & Skills, Youth Empowerment, Agriculture, Entrepreneurship, Accountable Representation, Infrastructure & Rural Welfare.',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #41Days #Security'
    ].join('\n');
  }
};
