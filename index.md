---
layout: homepage
---

<style>
  .paintings { display: flex; gap: 0.75em; margin: 2em 0; align-items: flex-start; }
  .paintings figure { margin: 0; min-width: 0; }
  .paintings img { width: 100%; height: auto; display: block; }
  .paintings figcaption { font-size: 0.75em; opacity: 0.7; margin-top: 0.4em; line-height: 1.3; }
  @media (max-width: 600px) { .paintings { flex-direction: column; } }
</style>

<div class="paintings">
  <figure style="flex: 2.04 1 0;">
    <img src="/assets/cezanne.jpg" alt="Mont Sainte-Victoire avec grand pin, Paul Cézanne">
    <figcaption>Paul Cézanne, <em>Mont Sainte-Victoire avec grand pin</em></figcaption>
  </figure>
  <figure style="flex: 1.26 1 0;">
    <img src="/assets/camoin.jpg" alt="Les Calanques de Piana, Corse, Charles Camoin">
    <figcaption>Charles Camoin, <em>Les Calanques de Piana, Corse</em></figcaption>
  </figure>
</div>

## About Me

I am a PhD student at [Laboratoire de Physique Théorique et Modèles Statistiques](https://www.lptms.universite-paris-saclay.fr/), under the supervision of [Valentina Ros](https://vale1925.wixsite.com/vros) and [Pierfrancesco Urbani](https://www.ipht.fr/en/pisp/pierfrancesco-urbani/)

I am interested in disordered systems, particularly high-dimensional dynamics and their applications to optimisation, ecosystems, and machine learning. I am also interested in mathematical finance and econophysics.

{% include_relative _includes/publications.md %}

{% include_relative _includes/teaching.md %}
