window.TODAY_TASK = {
  date: '2026-12-27',
  title: '20 Days to Election: NDC Challenges Tinubu to Debate Peter Obi — Protect Every Vote. Vote Oluwadara Kehinde (Akan)',
  desc: 'Today, 27 December 2026, with only 20 days until the 16 January 2027 election. The NDC has formally challenged President Tinubu to a live, unscripted one-on-one debate with Peter Obi, saying voters deserve to see candidates defend their plans. At the same time, Peter Obi has vowed that NDC will match any attempt at electoral fraud fire for fire — urging every Nigerian to get their PVC, vote, stay at the polling unit and protect the result. Pair this national call with Oluwadara Kehinde (Akan)’s people-centred agenda for Yewa North / Imeko-Afon. Share with friends and family. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/news');
    return [
      '20 DAYS TO ELECTION — DEBATE THE PLANS, PROTECT EVERY VOTE',
      '',
      'NDC challenges Tinubu to a live unscripted debate with Peter Obi.',
      'Obi: We will match electoral fraudsters fire for fire. Vote, stay, and protect your vote.',
      '',
      'Locally, vote Oluwadara Kehinde (Akan) for Yewa North / Imeko-Afon:',
      '• Youth Empowerment',
      '• Agriculture & Value Addition',
      '• Entrepreneurship & Small Business',
      '• Education & Skills',
      '• Accountable Representation',
      '• Infrastructure & Rural Welfare',
      '',
      '20 days to 16 January 2027. Get your PVC now. Engage friends and family. Every vote must count.',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Read more & share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #20Days #ProtectYourVote #DebateThePlans #OluwadaraKehinde'
    ].join('\n');
  }
};
