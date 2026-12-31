window.TODAY_TASK = {
  date: '2026-12-31',
  title: '16 Days to Election: Collect Your PVC — Deadline Extended to 7 January',
  desc: 'With 16 days until the 16 January 2027 election, today’s task is to share the news that INEC has extended PVC collection to 7 January 2027. Urge friends, family and neighbours in Yewa North / Imeko-Afon and across Nigeria to collect their Permanent Voter Cards now. Newly registered voters must get physical cards by the new deadline. Pair with Oluwadara Kehinde (Akan)’s call for every vote to count and his people-centred agenda. Engage, mobilise, get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '16 DAYS TO ELECTION — GET YOUR PVC NOW',
      '',
      'INEC has extended the PVC collection deadline to 7 January 2027 (from 31 Dec). Collection continues at LGA offices and FCT Area Council offices (excluding public holidays).',
      'Newly registered voters must collect physical PVCs by 7 Jan. Downloadable facility open until 15 Jan for eligible cases.',
      'Read: https://www.thecable.ng/breaking-inec-extends-pvc-collection-deadline-to-january-7/',
      '',
      'Oluwadara Kehinde (Akan) for Yewa North / Imeko-Afon urges everyone to collect their PVC and mobilise others. Your PVC is your power.',
      'Pair with his people-centred agenda:',
      '• Youth Empowerment',
      '• Agriculture & Value Addition',
      '• Education & Skills',
      '• Entrepreneurship & Small Business',
      '• Accountable Representation',
      '• Infrastructure & Rural Welfare',
      '',
      '16 days to 16 January 2027. Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Learn more & join: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #16Days #GetYourPVC #ProtectYourVote'
    ].join('\n');
  }
};