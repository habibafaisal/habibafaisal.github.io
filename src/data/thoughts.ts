// Short pieces shown on /thoughts, in this order. `heading` and `by` are optional.

export interface Thought {
  heading?: string;
  text: string;
  by?: string;
}

export const thoughts: Thought[] = [
  {
    heading: 'domino effect',
    text: 'i believe all the physical movements of the world are a consequence of mental movements, perpetrated at scale.',
  },
  {
    heading: 'identity',
    text: "we always associate a tag with ourselves which fuels our pride. nope, doesnt mean its negative. doesn't mean its egoistic. but what i mean here is that the quality which we feel distinguishes us from other people and is our unfair advantage can actually hold us back too. we tie ourselves to that quality and the moment someone humbles us, we don't have the courage to see the mirror. this point of our life becomes a fork in our road, we can either decide to go with the road less travelled because its painful, eyeopening or we can stick with the one which is ordinary, stable. theres a risk associated with pain and you don't know whether you'll be able to reach at your destination or not and then there's stability on the road taken by everyone but the higher risk is becoming a stranger to your own self\n\nits not a binary situation, theres a gray area and people have other variables affecting their choice but i do think this is the reason why some people are more likely to be alone than fit in because of the road they took - it makes them question more, the criteria keeps on evolving to a point where people who know themselves make it through. there is no way to bypass and knowing yourself can sometimes be disguised as 'i don't know'.",
  },
  {
    heading: 'clarity',
    text: 'clarity. we spend our lives to find clarity but never truly too. why? because in 90% of the cases our judgement is clouded by emotions. we are too scared, too involved and sometimes numb that we forget what it means to be in moment and live. we forget how to not project peoples perception of whats doable and whats not in our lives, and maybe be strong enough to be honest about clarity when we dont have it and be brave enough to establish when needed.',
  },
];
