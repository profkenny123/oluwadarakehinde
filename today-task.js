window.TODAY_TASK = {
  date: '2026-11-28',
  title: 'Share Obi’s Aba town hall message and Oluwadara Kehinde’s local agenda — 49 days to election',
  desc: 'With 49 days to the 16 January 2027 election, today’s task is to share Peter Obi’s recent town hall in Aba, Abia State (promises of an excuse-free government, fight against corruption, 10,000MW power, unity, and strong action on insecurity) paired with Oluwadara Kehinde (Akan)’s people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '49 DAYS TO ELECTION — OBI IN ABA + LOCAL AGENDA',
      '',
      'Peter Obi and Rabiu Kwankwaso held a town hall in Aba. He promised a government that will not give excuses for failures, fight corruption (public money for public good), generate at least 10,000MW of electricity, unite Nigeria, and tackle insecurity so our children are safe.',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)’s local agenda for Yewa North / Imeko-Afon:',
      '• Education & Skills',
      '• Youth Empowerment',
      '• Agriculture & Value Addition',
      '• Entrepreneurship & Small Business',
      '• Accountable Representation',
      '• Infrastructure & Rural Welfare',
      '',
      'Get your PVC. Engage friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'See more and join: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #49Days #Aba'
    ].join('\n');
  }
};
