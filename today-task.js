window.TODAY_TASK = {
  date: '2026-12-30',
  title: '17 Days to Election: Resources in the Hands of a Few Must Stop \u2014 Vote Competence, Compassion & Character',
  desc: 'With 17 days until the 16 January 2027 election, today\u2019s task is to share Peter Obi\u2019s message from Enugu: for too long Nigeria\u2019s resources have been in the hands of a few and that must stop. Do not vote because of ethnicity; vote for competence, compassion and character. Unite the country so that poverty falls and criminality reduces. The country belongs to all of us. Pair this national vision with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '17 DAYS TO ELECTION \u2014 RESOURCES IN THE HANDS OF A FEW MUST STOP',
      '',
      'Peter Obi in Enugu: For too long the resources of this country have been in the hands of a few people and that must stop. This country belongs to all of us. Do not vote because Peter Obi is Igbo \u2014 listen to all candidates, vote for competence, compassion and character. Unite Nigeria; pull people out of poverty and criminality will fall.',
      'Read: https://www.naijanews.com/2026/12/30/nigerias-resources-have-been-in-hands-of-few-people-and-it-must-stop-peter-obi/',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon:',
      '\u2022 Youth Empowerment',
      '\u2022 Agriculture & Value Addition',
      '\u2022 Education & Skills',
      '\u2022 Entrepreneurship & Small Business',
      '\u2022 Accountable Representation',
      '\u2022 Infrastructure & Rural Welfare',
      '',
      '17 days to 16 January 2027. Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Learn more & join: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #17Days #ResourcesForAll #Competence'
    ].join('\n');
  }
};
