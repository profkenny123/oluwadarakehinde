window.TODAY_TASK = {
  date: '2026-12-07',
  title: 'Share Oluwadara Kehinde\'s Youth Empowerment Agenda \u2014 40 days to election',
  desc: 'With 40 days to the 16 January 2027 election, today\'s task is to share Oluwadara Kehinde (Akan)\'s people-centred agenda on Youth Empowerment for Yewa North / Imeko-Afon: skills acquisition, employment, entrepreneurship support, digital and IT training, and giving young people a voice in governance. Pair it with Peter Obi\'s national vision of competence, production over consumption, and free education. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile2.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '40 DAYS TO ELECTION \u2014 YOUTH EMPOWERMENT',
      '',
      'Oluwadara Kehinde (Akan), NDC candidate for Yewa North / Imeko-Afon, is committed to youth empowerment:',
      '• Skills acquisition and vocational training',
      '• Employment and entrepreneurship support',
      '• Digital and IT training',
      '• Young people having a real voice in governance \u2014 not just mobilised at election time',
      '',
      'This local agenda pairs with Peter Obi\'s national vision: competence, character, compassion, free education, and moving Nigeria from consumption to production.',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #40Days #YouthEmpowerment'
    ].join('\n');
  }
};
