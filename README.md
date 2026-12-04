# IPE: Inverse Physics Engine for Video

[Nuo Chen](https://nuochen1203.github.io/)<sup>1</sup>, [Bangya Liu](https://neutrinoliu.github.io/)<sup>2</sup>, [Jian Zhang](https://jzh15.github.io/)<sup>1</sup>, [Guandao Yang](https://www.guandaoyang.com/)<sup>3</sup>, [Wuyang Chen](https://delta-lab-ai.github.io/)<sup>4</sup>, [Atlas Wang](https://vita-group.space/pi/)<sup>3</sup>, [Leonidas Guibas](https://geometry.stanford.edu/members/guibas/)<sup>5</sup>, [Gordon Wetzstein](https://profiles.stanford.edu/gordon-wetzstein)<sup>5</sup>, [Zhiwen Fan](https://zhiwenfan.github.io/)<sup>1</sup>

<sup>1</sup>[PHAI Lab](https://phai-lab.github.io/), TAMU · <sup>2</sup>2077AI · <sup>3</sup>UT Austin · <sup>4</sup>SFU · <sup>5</sup>Stanford

[Project page](https://inverse-physics-engine.github.io/) · [arXiv](https://arxiv.org/abs/2612.06280) · [Hugging Face](https://huggingface.co/nnuochen/IPE)

IPE (Inverse Physics Engine) is a feed-forward network that recovers pixel-aligned dense maps of density, friction and stiffness directly from real videos, without fitting a simulator to each scene. It formulates estimation as Bayesian fusion in a shared latent space: the per-cell product of an appearance prior and a kinematic likelihood gives a dense posterior. Counterfactual mid-training adapts a pretrained video generator on groups of simulated clips that share an identical initial frame and vary a single attribute, so the kinematic likelihood reads physical properties from motion.

## Code

Code: [github.com/phai-lab/IPE](https://github.com/phai-lab/IPE). Model weights: [huggingface.co/nnuochen/IPE](https://huggingface.co/nnuochen/IPE).

## Sources

The real-world test clips and the measurement photos (IPE-Real) were recorded by the authors. In-the-wild input videos on the project page and in the overview video come from [Pexels](https://www.pexels.com/) ([Pexels License](https://www.pexels.com/license/)) and [DAVIS](https://davischallenge.org/) (car-roundabout, soapbox, rhino, bear, bmx-bumps, boxing-fisheye, breakdance-flare, bus, color-run, crossing). The closing mosaic of the overview video also shows clips from [Physics 101](http://phys101.csail.mit.edu/) and one scene from [DL3DV](https://dl3dv-10k.github.io/DL3DV-10K/). The method figure uses the DAVIS clip camel, two scenes from DL3DV and simulated IPE-Sim frames. All maps shown are IPE outputs on these inputs.

<details>
<summary>Pexels videos</summary>

[853809](https://www.pexels.com/video/853809/) · [1585728](https://www.pexels.com/video/1585728/) · [2404290](https://www.pexels.com/video/2404290/) · [3196417](https://www.pexels.com/video/3196417/) · [3201085](https://www.pexels.com/video/3201085/) · [3752423](https://www.pexels.com/video/3752423/) · [4039810](https://www.pexels.com/video/4039810/) · [4211314](https://www.pexels.com/video/4211314/) · [5391401](https://www.pexels.com/video/5391401/) · [5479443](https://www.pexels.com/video/5479443/) · [5524951](https://www.pexels.com/video/5524951/) · [5538287](https://www.pexels.com/video/5538287/) · [5592547](https://www.pexels.com/video/5592547/) · [5592640](https://www.pexels.com/video/5592640/) · [5740606](https://www.pexels.com/video/5740606/) · [5871327](https://www.pexels.com/video/5871327/) · [5952083](https://www.pexels.com/video/5952083/) · [6077079](https://www.pexels.com/video/6077079/) · [6077402](https://www.pexels.com/video/6077402/) · [6144418](https://www.pexels.com/video/6144418/) · [6150668](https://www.pexels.com/video/6150668/) · [6150671](https://www.pexels.com/video/6150671/) · [6176556](https://www.pexels.com/video/6176556/) · [6247898](https://www.pexels.com/video/6247898/) · [6253870](https://www.pexels.com/video/6253870/) · [6253877](https://www.pexels.com/video/6253877/) · [6254509](https://www.pexels.com/video/6254509/) · [6573525](https://www.pexels.com/video/6573525/) · [6573629](https://www.pexels.com/video/6573629/) · [6613345](https://www.pexels.com/video/6613345/) · [6789602](https://www.pexels.com/video/6789602/) · [6790014](https://www.pexels.com/video/6790014/) · [6848067](https://www.pexels.com/video/6848067/) · [6853902](https://www.pexels.com/video/6853902/) · [6872061](https://www.pexels.com/video/6872061/) · [7492604](https://www.pexels.com/video/7492604/) · [7560803](https://www.pexels.com/video/7560803/) · [7673972](https://www.pexels.com/video/7673972/) · [7686987](https://www.pexels.com/video/7686987/) · [7767241](https://www.pexels.com/video/7767241/) · [8011404](https://www.pexels.com/video/8011404/) · [8011409](https://www.pexels.com/video/8011409/) · [8102764](https://www.pexels.com/video/8102764/) · [8145797](https://www.pexels.com/video/8145797/) · [8172962](https://www.pexels.com/video/8172962/) · [8298623](https://www.pexels.com/video/8298623/) · [8347918](https://www.pexels.com/video/8347918/) · [8348030](https://www.pexels.com/video/8348030/) · [8447829](https://www.pexels.com/video/8447829/) · [8554366](https://www.pexels.com/video/8554366/) · [8979545](https://www.pexels.com/video/8979545/) · [9760429](https://www.pexels.com/video/9760429/) · [9833853](https://www.pexels.com/video/9833853/) · [10805312](https://www.pexels.com/video/10805312/) · [12165308](https://www.pexels.com/video/12165308/) · [12363705](https://www.pexels.com/video/12363705/) · [15157114](https://www.pexels.com/video/15157114/) · [19428462](https://www.pexels.com/video/19428462/) · [19948477](https://www.pexels.com/video/19948477/) · [31881748](https://www.pexels.com/video/31881748/) · [32484430](https://www.pexels.com/video/32484430/) · [32525299](https://www.pexels.com/video/32525299/) · [34978996](https://www.pexels.com/video/34978996/) · [35354830](https://www.pexels.com/video/35354830/) · [37252006](https://www.pexels.com/video/37252006/) · [39146538](https://www.pexels.com/video/39146538/) · [39924269](https://www.pexels.com/video/39924269/)

</details>

## Citation

```bibtex
@misc{chen2026ipeinversephysicsengine,
      title={IPE: Inverse Physics Engine for Video}, 
      author={Nuo Chen and Bangya Liu and Jian Zhang and Guandao Yang and Wuyang Chen and Atlas Wang and Leonidas Guibas and Gordon Wetzstein and Zhiwen Fan},
      year={2026},
      eprint={2612.06280},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2612.06280}, 
}
```

## License

This project page is licensed under [CC BY 4.0](LICENSE), except third-party material listed under Sources, which remains under its original licenses.
