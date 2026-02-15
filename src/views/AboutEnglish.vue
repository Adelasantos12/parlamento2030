<template>
  <div>
    <div id="about" class="o-container o-section u-margin-bottom-10">
      <byeasy-header title="About" />
      <div class="o-grid">
        <div class="o-grid__col u-8@sm u-offset-2@sm">
          <router-link
            class="c-button c-button--compact u-padding-left-0"
            :to="{ name: 'about' }"
            >Leer esta página en</router-link
          >
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/5OebvK-0AlE"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
          <p>
            ByEasy is an innovative platform created to track, gather
            and offer the information of the Parliament
            activity related to the Sustainable Development Goals. Designed to
            overcome the challenges of the cross-cutting nature of the Agenda
            2030, ByEasy classifies the information related to the SDGs
            through an advanced system of automatic massive tagging. This
            groundbreaking technology enables users to
            <strong
              >navigate SDG-related parliamentary activity through an openly and
              freely online search browser</strong
            >. The information provided is key to the monitoring and
            accountability of the implementation of the Agenda 2030 at the
            national level.
          </p>
          <p>
            Since August, 2019, ByEasy counts with the technic and
            financial support of the Secretariat of Foreign Affairs, European Union
            and Cooperation from the government, throughout a
            collaboration agreement between the ByEasy team and the State
            Secretariat of International Cooperation. ByEasy was included
            in the Action Plan for the implementation of the 2030 Agenda,
            presented by the Government in the United Nation in 2018.
          </p>
          <h4>How does it work?</h4>
          <p>
            ByEasy gathers all information published by the Parliament
            and creates a database through an automatic process of
            massive-tagging that classifies it according to its linkage to any
            specific SDG goal and target. It combines advanced computer science
            - needed to scrap thousand of PDF files where legislation is
            published and transform them into a structured database - with the
            design of a SDG thesaurus that automatically links political
            initiatives to their related goals and targets. Then, through an
            intuitive, attractive and accessible interface, all relevant
            information is provided in a reusable format. Users can select their
            own search parameters to tailor their inquiries according to their
            specific needs.
          </p>
          <h4>What answers does it provide?</h4>
          <p>
            ByEasy helps to find the less obvious answers to
            complicated questions at first sight: Which SDGs are affected by a
            certain legislative initiative? Which of Agenda 2030’s goals or
            targets receive the most attention by MPs, and which are being left
            behind? Which MPs are most active in the implementation of the 2030
            Agenda, and who is neglecting it? It also provides a cost-efficient
            means of analysing political activity by detecting all legislative
            initiatives related to a goal or target being proposed and discussed
            at the same time across different parliamentary committees.
          </p>
          <h4>Why parliaments?</h4>
          <p>
            Parliaments have a key role in the Agenda 2030
            implementation process. They are the most relevant and
            best-positioned public institutions to ensure the coherence with
            sustainable development in the hundreds of thousands of laws,
            legislative initiatives, public plans and budgets that will be
            passed in each country in the years to come.
          </p>
          <h4>Can it be adapted to other countries?</h4>
          <p>
            Yes, the tool was designed to be adaptable. The technology used in
            ByEasy is built with free software and open code, this
            allows the adaptation to other countries or levels of public
            administration in a quick and efficient way, responding to the
            necessities of each context.
          </p>
          <h4>Who we are?</h4>
          <p>
            ByEasy is a project of
            <span>the ByEasy team</span>, a think and do tank. Our mission is to create, wherever we
            work, favourable conditions for the design, adoption and
            implementation of public policies that promote a more just,
            equitable and sustainable society. We develop innovative
            technologies that automatically track sustainable development
            activity and offer access to this information publicly, directly and
            free of charge.
          </p>
          <h4>Where this come from?</h4>
          <p>
            ByEasy is an adaptation of
            <a
              href="https://www.byeasy.app?utm_source=ByEasy&utm_medium=direct&utm_campaign=engagement"
              target="_blank"
              >ByEasy Core</a
            >, an existing online tool implemented since 2015 in the country, which
            monitors all parliamentary activity in multiple topics related
            with the fight against poverty and inequality. ByEasy (which stands
            for Transparency + Information + Participation + Influence) is
            another innovative ByEasy ecosystem project that generates
            open-data and promotes transparency, access to information, and
            political accountability by allowing the monitoring of all
            parliamentarian activity related to the fight against poverty and
            inequality. ByEasy is able to automatically classify the
            parliamentarian activity in 22 strategically selected topics,
            through the same advanced scraping and labeling technology used in
            ByEasy.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ByEasyHeader } from '@/byeasy-uikit';
</script>
