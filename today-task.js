window.TODAY_TASK = {
  date: '2027-01-02',
  title: '14 Days to Election — Reclaim Nigeria, Get Your PVC',
  desc: 'With 14 days until the 16 January 2027 election, today’s task is to share Peter Obi’s New Year call to reclaim the country and restore confidence. Urge friends, family and neighbours to collect their PVCs before the extended 7 January deadline, reject vote-buying and ethnic divisions, and pair the national vision with Oluwadara Kehinde (Akan)’s people-centred agenda for Yewa North / Imeko-Afon. Engage, mobilise, protect every vote. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '14 DAYS TO ELECTION — RECLAIM NIGERIA, GET YOUR PVC',
      '',
      'Peter Obi urges Nigerians: This is the year to free yourselves from hunger, insecurity and corruption. Use the 16 January 2027 polls to restore confidence and reclaim the country. Do not exchange your vote for money. Do not let tribe or religion divide us.',
      'Read/Share: https://thesun.ng/2027-obi-urges-nigerians-to-reclaim-country-restore-confidence-at-january-16-polls-2/',
      '',
      'Oluwadara Kehinde (Akan) for Yewa North / Imeko-Afon stands with this vision. His local agenda:',
      '• Youth Empowerment',
      '• Agriculture & Value Addition',
      '• Education & Skills',
      '• Entrepreneurship & Small Business',
      '• Accountable Representation',
      '• Infrastructure & Rural Welfare',
      '',
      '14 days left. PVC collection extended to 7 January. Get yours. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Learn more & join: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #14Days #GetYourPVC #ReclaimNigeria'
    ].join('\n');
  }
};