window.TODAY_TASK = {
  date: '2026-12-29',
  title: '18 Days to Election: Obi in Sokoto Vows to Build a New Nigeria — Security, Education & Production',
  desc: 'With 18 days until the 16 January 2027 election, today\u2019s task is to share Peter Obi\u2019s message from the Sokoto campaign: do not sell your vote for money, governance must work for all Nigerians, prioritise security so farmers return to farms and children go to school, free and compulsory basic education, move from consumption to production, and rehabilitate dams for year-round agriculture. Pair this national vision with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '18 DAYS TO ELECTION — OBI IN SOKOTO: BUILD A NEW NIGERIA',
      '',
      'Peter Obi in Sokoto: Do not exchange your vote for money — the money they share is your money. Collect it, but vote according to your conscience. Governance must work for the welfare of all Nigerians, not a few. Security so farmers return to farms and children attend school. Free and compulsory basic education. Move from consumption to production. Rehabilitate dams and expand irrigation for year-round farming.',
      'Read: https://thenationonlineng.net/obi-vows-to-build-new-nigeria/',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon:',
      '\u2022 Youth Empowerment',
      '\u2022 Agriculture & Value Addition',
      '\u2022 Education & Skills',
      '\u2022 Entrepreneurship & Small Business',
      '\u2022 Accountable Representation',
      '\u2022 Infrastructure & Rural Welfare',
      '',
      '18 days to 16 January 2027. Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Learn more & join: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #18Days #Sokoto #Security #Education'
    ].join('\n');
  }
};
