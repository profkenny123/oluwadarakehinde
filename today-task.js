window.TODAY_TASK = {
  date: '2026-12-08',
  title: 'Share Peter Obi\'s Adamawa Unity Message and Oluwadara Kehinde\'s Local Agenda \u2014 39 days to election',
  desc: 'With 39 days to the 16 January 2027 election, today\'s task is to share Peter Obi\'s powerful message from the Yola/Adamawa town hall: uniting Nigerians across ethnic, religious and political lines, urging everyone to get their PVC, and promising free education, electricity and healthcare. Pair it with Oluwadara Kehinde (Akan)\'s people-centred agenda for Yewa North / Imeko-Afon focused on accountable representation, infrastructure, youth empowerment and rural welfare. Engage friends and family. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile2.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '39 DAYS TO ELECTION \u2014 UNITY + LOCAL AGENDA',
      '',
      'Peter Obi in Adamawa: We will unite Nigeria across tribes, faiths and politics. Get your PVC. Free education, reliable power and healthcare are possible.',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)\'s agenda for Yewa North / Imeko-Afon:',
      '\u2022 Accountable, year-round representation',
      '\u2022 Infrastructure and rural welfare',
      '\u2022 Youth empowerment and skills',
      '\u2022 Agriculture, entrepreneurship and education',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #39Days #Unity'
    ].join('\n');
  }
};
