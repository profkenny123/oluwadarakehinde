window.TODAY_TASK = {
  date: '2026-12-10',
  title: 'Human Rights Day: Making Humanity Together \u2014 37 days to election',
  desc: 'With 37 days to the 16 January 2027 election, today is International Human Rights Day (theme: Making Humanity Together). Human rights are our shared story, shared power and shared future. Oluwadara Kehinde (Akan) stands for accountable, people-centred representation that upholds the dignity and rights of every resident in Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/human-rights-day-ok-2026-12-10.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '37 DAYS TO ELECTION \u2014 HUMAN RIGHTS DAY + LOCAL AGENDA',
      '',
      'Today is International Human Rights Day: Making Humanity Together.',
      'Human rights are our shared story, power and future.',
      '',
      'Oluwadara Kehinde (Akan) commits to people-centred representation that protects the dignity, rights and welfare of every person in Yewa North / Imeko-Afon.',
      '',
      'Pair the national vision with local action:',
      '\u2022 Accountable Representation',
      '\u2022 Youth Empowerment',
      '\u2022 Education & Skills',
      '\u2022 Rural Welfare',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #37Days #HumanRightsDay'
    ].join('\n');
  }
};
