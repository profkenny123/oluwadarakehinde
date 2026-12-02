window.TODAY_TASK = {
  date: '2026-12-02',
  title: 'Share Obi’s warning on judicial interventions and Oluwadara Kehinde’s local agenda — 45 days to election',
  desc: 'With 45 days to the 16 January 2027 election, today’s task is to share Peter Obi’s statement criticising a Federal High Court ruling on the SDP presidential candidate. He warned that repeated judicial interventions in opposition politics could weaken democracy and called for the judiciary to remain a dependable partner. Pair this with Oluwadara Kehinde (Akan)’s people-centred agenda for transparent, homegrown representation in Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '45 DAYS TO ELECTION — PROTECT OPPOSITION + LOCAL AGENDA',
      '',
      'Peter Obi faults court ruling on SDP candidate and warns against systematic weakening of opposition parties.',
      'He respects the judiciary but says this appears to be one judicial intervention too many ahead of 2027.',
      '',
      'Pair the national movement with Oluwadara Kehinde (Akan)’s local agenda for Yewa North / Imeko-Afon:',
      '• Youth Empowerment — skills, jobs, digital training, voice in governance',
      '• Agriculture & Value Addition — modern practices for farmers',
      '• Entrepreneurship & Small Business — support for traders and startups',
      '• Education & Skills — vocational, digital, IT pathways',
      '• Accountable Representation — year-round engagement and oversight',
      '• Infrastructure & Rural Welfare — roads, water, power, community welfare',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #45Days #ProtectDemocracy'
    ].join('\n');
  }
};
