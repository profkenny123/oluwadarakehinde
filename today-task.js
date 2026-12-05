window.TODAY_TASK = {
  date: '2026-12-05',
  title: 'Share Peter Obi’s London message: 2027 election is critical — 42 days to election',
  desc: 'With 42 days to the 16 January 2027 election, today’s task is to share Peter Obi’s message from London that the election is critical to Nigeria’s existence. Pair it with Oluwadara Kehinde (Akan)’s local agenda for accountable representation in Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile2.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '42 DAYS TO ELECTION — 2027 IS CRITICAL TO NIGERIA’S EXISTENCE',
      '',
      'Peter Obi in London: The 2027 election is critical to our existence and development. Take your future into your hands.',
      'Address insecurity, poverty, tribal disunity and corruption with competent leadership.',
      '',
      'Locally, support Oluwadara Kehinde (Akan), NDC candidate for Yewa North / Imeko-Afon.',
      'His agenda: Education & Skills, Youth Empowerment, Agriculture, Entrepreneurship, Accountable Representation, Infrastructure & Rural Welfare.',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #42Days'
    ].join('\n');
  }
};
