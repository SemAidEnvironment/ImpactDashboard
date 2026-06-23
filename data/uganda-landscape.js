const landscape = {
  title: "Mount Elgon Restoration Landscape",
  summary:
    "A flagship story-map for eastern Uganda, where coffee livelihoods, soil protection, erosion control, biodigesters, tree planting, and rainwater systems can be read as one step-by-step restoration approach.",
  overview:
    "This first flagship landscape is built from a 2022 field-monitoring journey across Kabeywa, Kapchorwa, Bukwo, and Kween. The stops reveal a connected restoration logic: work starts with producer groups and trusted local actors, moves into farm-level soil and water practices, tackles hotspot erosion, and then extends into household water and circular nutrient systems.",
  overviewPoints: [
    "The landscape story is rooted in real field stops rather than abstract portfolio language.",
    "Coffee production appears throughout the journey, but the work is clearly wider than coffee alone.",
    "Soil, water, tree cover, and household systems show up as linked parts of one restoration sequence.",
  ],
  approachIntro:
    "The field stops do not represent a single linear project timeline in every village. Instead, they show a repeatable restoration sequence that can start with groups, deepen through farm practices, respond to erosion hotspots, and expand into water and household resilience systems.",
  heroMetrics: [
    {
      value: "13",
      label: "documented field stops",
      note: "Curated from the 2022 MEL journey in the KML export.",
    },
    {
      value: "4",
      label: "district clusters",
      note: "Kabeywa, Kapchorwa, Bukwo, and Kween.",
    },
    {
      value: "4",
      label: "restoration steps",
      note: "A clearer way to read the landscape than a loose set of points.",
    },
  ],
  pillars: [
    {
      title: "Coffee and producer livelihoods",
      text:
        "Coffee is both an economic engine and a practical entry point for restoration, linking quality, market access, training, and on-farm management.",
    },
    {
      title: "Soil, trenches, and erosion control",
      text:
        "Trenches, bunds, Napier grass, gully works, and tree planting all respond to runoff, soil loss, and declining farm resilience.",
    },
    {
      title: "Water and circular farm systems",
      text:
        "Rainwater tanks, biodigesters, and bio-slurry application reduce fuelwood pressure, improve nutrient cycling, and strengthen household systems.",
    },
  ],
  steps: [
    {
      id: "step-1",
      number: "01",
      shortLabel: "Start with groups",
      title: "Start with producer groups and trusted local actors",
      text:
        "Use cooperatives, lead farmers, savings groups, and training-of-trainers to create a practical entry point for restoration and uptake.",
      color: "#087880",
    },
    {
      id: "step-2",
      number: "02",
      shortLabel: "Protect soil on farms",
      title: "Protect soil, water, and productivity on farms",
      text:
        "Introduce trenches, bunds, Napier placement, crop management, and farmer learning that keeps water, fertility, and yields from running downhill.",
      color: "#36C726",
    },
    {
      id: "step-3",
      number: "03",
      shortLabel: "Restore hotspots",
      title: "Stabilize erosion hotspots and re-establish vegetation",
      text:
        "Tackle the most degraded parts of the landscape with gully works, sediment capture, tree establishment, and visible restoration of exposed ground.",
      color: "#EFB417",
    },
    {
      id: "step-4",
      number: "04",
      shortLabel: "Extend water systems",
      title: "Extend restoration into water, nutrients, and household systems",
      text:
        "Add rainwater storage, biodigesters, and bio-slurry use so the landscape strategy also improves fuel, water access, and nutrient cycling at household level.",
      color: "#4FD4C7",
    },
  ],
  impactSignals: [
    {
      title: "Tree establishment in an erosion hotspot",
      value: "4,000 trees",
      text:
        "One erosion hotspot was reported with around 4,000 newly planted trees. Roughly 60% were still alive three months later, despite a weak rainy period.",
      source: "Land restoration hotspot, Bukwo cluster",
    },
    {
      title: "Sediment capture after gully works",
      value: "0.8 m",
      text:
        "A Kapchorwa gully site reported about 0.8 meters of sediment deposition behind one restored structure, with additional material already reused for stabilization.",
      source: "Gully restoration stop, Kapchorwa",
    },
    {
      title: "Local biodigester uptake",
      value: "15 units",
      text:
        "One hotspot already had 15 biodigesters built, with at least 5 more households requesting construction at the time of the visit.",
      source: "Biodigester hotspot, Kapchorwa",
    },
    {
      title: "Household water-cost relief",
      value: "UGX 150k to 30k",
      text:
        "One household expected a rainwater system to cut a monthly water bill from around UGX 150,000 to below UGX 30,000.",
      source: "Rainwater tank at Cisco's",
    },
    {
      title: "Farmer-reported coffee gains",
      value: "4m to 8.5m UGX",
      text:
        "At one stop, a farmer described coffee sales rising from around 4 million UGX to 8.5 million UGX after combined soil and bio-slurry management.",
      source: "Mount Elgon Organic Farmers Organization",
    },
    {
      title: "Yield signal from soil and bio-slurry management",
      value: "560 kg to 780 kg",
      text:
        "Another farmer-reported signal described production moving from about 560 kg in 2020 to 780 kg after bio-slurry use and improved soil management.",
      source: "Mount Elgon Organic Farmers Organization",
    },
  ],
  evidenceNote:
    "This prototype uses the placemark coordinates, numeric observations, field narratives, and hosted photos from the file 'GFF MEL Uganda 2022.kml'. The four-step approach and page structure are editorial framing added on top of that source. The signals shown here are best treated as directional evidence from field monitoring, farmer testimony, and implementation observations, not audited portfolio totals.",
  quote: {
    title: "A landscape voice worth keeping",
    text:
      "\"A lot of water used to pass here but since we dug the trenches it is not doing so anymore. When the trenches are full we use the soil to put around the coffee tree because it is very nutritious.\"",
    attribution: "Techka Women's Group, Kween",
  },
  footer:
    "Prototype landscape page for a wider restoration atlas. Next steps: add photos, boundary layers, and structured evidence fields.",
  categories: {
    coffee: {
      label: "Coffee and producer groups",
    },
    soil: {
      label: "Soil and trenching",
    },
    land: {
      label: "Land restoration",
    },
    water: {
      label: "Water systems",
    },
    circular: {
      label: "Biodigesters and bio-slurry",
    },
  },
  stops: [
    {
      id: "kabeywa-cooperative",
      order: 1,
      stepId: "step-1",
      name: "Kabeywa United Coffee Cooperative",
      locality: "Kabeywa cluster",
      category: "coffee",
      lat: 1.3073154,
      lon: 34.3821485,
      summary:
        "A producer group reflecting on its first international coffee shipment, including price-setting challenges, quality pressure, and the need for stronger export support.",
      evidence:
        "The field note emphasizes that quality, pricing literacy, and contractual understanding are as important to livelihoods as agronomic practices.",
      quote:
        "\"The only way to come out of that challenge is maintaining your quality.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzSuhZNvO1KNMonWfS8BcXA4cWNHH4TAE1oBGfOBR4Y9dQmbAtY-aqE5wQa2tk1LkQBb0B5av2Q7NlZZd2Pzn7buiJ_nCghxIpA7i8yXlfl_1LGkFzUcTHXW5yv2jM0cYgrMh-S_Ll7TuAOfIMhYKmkVlaWIJVJONVtKQ2NmAhhZ_Nfue6EAB864YeprTudzLZpabyEYI8oJ0sLs1SHqTxasAQRSb90NA?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gy18BgkcVU8KehKnINFgW1QiJTMVDHXh928Wxq5Xs1jB6B5hFWM-2KB2UyVXGY3c8liO8T3VvVHYt0WHChLHkSMadUmokmcY2LIsuBkIFagsCfZTjbgBbkvNtl0kOQZxbfZByYvsS5jzEnWGlE8M5jBs4NC6G4IPV-m6OoTESmrG420o6iP6zmZsLrIpV7sIoHvEfH9MoQioG3f4D1Rv2joMvx3KwNWzQ?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gw6tj-uIIvjkTvUW3dpHmd5JMvI8NN_71dZZyb6CeOpWTnjmPi3EIjJNsfecBfGl18qp6iu6vDwBUJ83DDQnn8zAmRKsxI-LRJsyOmjxvYVtsHUo2pV475riHxL5Iy2BnlH2igyEaQP7FptfRi_V4syl-Pt7RKapOhwq5N_IbVCqJN0aTTLGKEe3jpWkURs3CUtVyuhZCthfi4NDtLDiDmYgLszZqj0-w?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gwozd7B_HoEscjloJGlSALtLCBshaamOFFQu99I4gIikuBkSSFeRltlYPyChAAk5bkjz8VoU7edCKPBfjFMKtwBEaVj5UpS-QREeuZweb_ScfYpUPT31DwbQazJKS9XeZFai80Dea_qBH7qNDbSNE9D_KclW0WniDIie_4POE6yMxhpDU1u_3Ct8246nfnI7DDbmFvk9ZJXsGi6N5_6zt1ZST_0St4YDQ?authuser=0&fife=s1200",
      ],
    },
    {
      id: "wadea-farm",
      order: 2,
      stepId: "step-2",
      name: "Wadea Emanuel's Farm",
      locality: "Kabeywa cluster",
      category: "soil",
      lat: 1.3078338,
      lon: 34.3807929,
      summary:
        "A farm-level example of trenches and Napier grass used to slow soil erosion in a coffee system already facing coffee berry disease pressure.",
      evidence:
        "The stop also surfaced a training gap around copper-based disease control and how farmers interpret approved inputs in organic systems.",
      quote: "\"This farmer is really guarding his soil.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GxrmEp1Fgo7bjDv0HiKw_Y1drlNrbyczRESmNRObdlF0S0tvEsIDwcGUaJu467y-mLgqEh5mBPtcsyQTLEugdBUcm6w4d6lxLU4DYtE5kWO3LinBkgmn7HY1fGrXcuqzWeV8KPokwittqyWTXBOn5nbZppep7laXLWN9Hw-9h05AioEVdU42dU_b8kXt3UJ6_WSVK8tkeqhtnuBhLvqbwC1_1HTvkBUPw?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzwJDoZw9hPaCleA833rfc6-vgtBaGxx3r8X4uq3oa-eA0MKiSHP8faHNFzCJKpbzyqTqlAcPiLn5EX0kQTNFq_y3kzFgKULGyLbn3JRvif77ucW8tNcWYzk7Sfa09LHbVo0NQIasSzDGfB4b1bMeEszsANVp81iSenBYTSnkQbv2XpoDD5bW-u_Y9q6tLi-MXksg1ogy_IWU_L6lvq864klDJzFn74Ew?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzteIit00ebMZuhtHjRBARAEXb-jtKpmGED31T8zK-iMNxh6n8yJAssMKbHcqUkEGjgGJZucGygUgoxgGQg_mT3uPDGbk10IxsOH_3MyJDfc-Gy_zQbJuHCAL66MErzO9q3qMY60DiHQ5aPUayK_q6FqhgaVOxyXnBDV7V8nnkagyNf0us_RaxpMb8v5dLvmNj8Z2I3xHxKi8HYwuGU4iAekBYhQJWdsw?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gxu17LkE1u8o0ADKp-GQmOb3aMSJHJo2CaXdnzorkWo9ULGlp_ZPpAl2hkEvRlbNp5n1dLI7o18uTRn3IxZMkYls18nETv1ucSBQk3StRk2RAvihAzjx4s-hvKv1_GFNlTZF94nmvtF7ew1q701SNO2CYiUr84UeiHYi_6XEQdMypqq-6i-ivU4RE6cWkjazgQzdos_OPC7o_7V9SwP9UVZ6Hm-ixPlOA?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GwKx8ELvYUtF05hTtbTr429p-JRMkcft7KSOZ7YaQ7QpEjIOmkI5C6Mk0jybSnqp5--E3ptVMEKYy5yzU-IfKomMitcRfXQ-LZxZBJ4UQb6rs8z1T7X-zgDiiEbWNW2Ri7C1ZenEyNtbOqFUs4ukmL0RkrVPNkVkxK_Zx7m6_yYywy-cXUT3cCs613wRVTdVdRXf91uJeVFdfmGrGUK2Kh5Rts4dsnVpQ?authuser=0&fife=s1200",
      ],
    },
    {
      id: "kapkwai-group",
      order: 3,
      stepId: "step-1",
      name: "Kapkwai Farmers Group",
      locality: "Kapchorwa",
      category: "soil",
      lat: 1.3562024,
      lon: 34.4047381,
      summary:
        "A savings group that adopted training-of-trainers methods to spread trenching and soil-water conservation among members.",
      evidence:
        "Farmers described trenches as both erosion control and a source of fertile soil that reduced fertilizer purchases and improved coffee performance.",
      quote:
        "\"Most members have trenches. We have tried and seen the benefit.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzdWG70kPunWLRM8FdubcHcY8RAuJw0cH4LkZW_t4jaIhvc7-ai9lCil7WcWl-a13W0VMMHlxQP-q80-fasU0C-K71CkIqObrbeYY57avpa5nSlSWcHXqo9_L4VyZYQqSUyc9abyqdhAOvoBJqL7onveo5ZB--Hgp0J8qaZVoybGFDKCWO17Ryb0PjDsMzOkRfh4r5DNxSGaDTVjdw_kTZV2lm0Kh8LTw?authuser=0&fife=s1200",
      ],
    },
    {
      id: "meofu",
      order: 4,
      stepId: "step-1",
      name: "Mount Elgon Organic Farmers Organization",
      locality: "Kapchorwa",
      category: "coffee",
      lat: 1.3832412,
      lon: 34.4187061,
      summary:
        "A strong mixed story of coffee income, bio-slurry application, trenching, and tree nurseries, showing how one landscape stop can connect productivity with restoration logic.",
      evidence:
        "Farmer-reported changes included a jump from about 4 million to 8.5 million UGX in coffee sales and an increase from around 560 kg to 780 kg after better soil management.",
      quote: "\"We want to see this place green.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gy3VJj-klaOOGzZnQEpZPJa5hcTLnjh96L5Qe_LumXIlKduPyZPLbgj8k8PtaPm-3-h2ogljqgu5sQEfzIUWi7kHdxB5PMCxwP1Dvt54L9yMoDwlFBOvkXi1FzmPBt6FIfVunNgx--5JpuaYMNNmSn54r6YeDfYRzclZP6wh0h_12ATEXuwqor2l7WVBzO2nHoZa5wUjwflQUHYALAj_voUlY5yMZo55A?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GxNqJOh9xQs43dDAh4tFglGy2p2B4lUygHDts1p4cY2WpQSEyAYB2q26ERDRm9AjTOLDL9lHl_1kuktnLejEbzabtoM7ecyIcj7bkLLktQnP11iU3plJG1dME_ms6gYvsih2ukwAyBHnoR8y0Uj_3E_suLO8s06nwo7AGR217xn5tO8ExzT-O8YPNd08UCftrtcSd6bivE79X0dvKoWNxfsfoQ_0rdhrg?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GxL2M50ZoexJSDNm-6tDxmL9shfQL0BaFLiquC78Zzwqa_7AZTuPBcPAuJN5O_fYNDx8lJWnaDYj2bQV5ObPSjqmxwPq7OLaOdBaRvmcDHVtLXuQctLVGA3lk-hBIeMtofR3udwROhd8ZIKnS2nKU2N6UsrwSYjsAEnnbDGQrakMyrqVrKzhFC1P3LSl-4bfCqJBunmbQ1WoUX9Vq8s6h8WSG3vRJmV_A?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzzwglJrJVESxakxIxHewtqSZNZA5XX0zXaLOc-7E_hWvoarBJSYqj29TgG0hpOaPAId7B8KM03fsUpqA2IgTtRwtOxK3jv547GX_Xgv5w3f3E8g0DR5DQdBGSHrbwVe0bAR15yQGQIJ8lK9paTaHuQ3diZyG1UWA5L-VOPX2jIQxS0pvvbqwHWL7qv-AXxHCwij_8Yxy8DSFJ6sp3FRtWKauxrLm-21A?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gy54M57P4E1C9vY-mmE-fGKQOdqPlrTCVKJuOILIixQ0COiV7AP5q6xZ94fc7xhRQIOW2r0wJF3lYP00DTUc0UKPgpmMLg9vZVX1LNdnW-pWLQmFkuKE5CkiZ5jRcODL6HMfpJ_uhWgKlH3mReglx7pMJM-EP8ai1HvT9bzqvtR-zMrcRj9xG5QOx66rRe2cRTNwIr0hGQz7aNSLQDiSnC5bV45W_dT6A?authuser=0&fife=s1200",
      ],
    },
    {
      id: "gully-restoration",
      order: 5,
      stepId: "step-3",
      name: "Gully Restoration Hotspot",
      locality: "Kapchorwa",
      category: "land",
      lat: 1.4096372,
      lon: 34.4054743,
      summary:
        "A hotspot erosion site where gabions, grasses, trees, and community-led stone placement work together to slow runoff and rebuild eroded ground.",
      evidence:
        "One field observation recorded about 0.8 meters of sediment deposition behind a restored structure, while tree survival around surrounding farms was estimated at roughly 80% at that stage.",
      quote:
        "\"We can measure that 0.8m of sediment has deposited.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gy3Zh62s5LmOLMy1ds5Oh325FB7eKCqyhCobuJIy-On2qgYWIM0GdDqjdKmbFAVmEuNk9_1Q8D4fCWoUnJVpFNu1YW16QkvtITbPprtnJA0B53O-s9HC3bCMbBXKnn4a4on6CUKqi3b1-0NF-ahRiYpAJ2IZs7LIwLm1bazFT6VZYVbEAg2AlZvWyjDHgt6QEVOYGxb_zsj8aUrUMoAiKsXVn9DE5XeVQ?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GxJG7_g-D1FsG_FqkOqfd5Tt8lQ1gUJYszDCE3bXfaGBRoWnYS8t1vhAdiLzAlNTPBkwMDnXsZCA4zkdS8krqbQZevp7XGwB2zoQNSlw06fyB7eMyVbTHya3uJhZS9VMikGrH-s8piv0cHGGTfHcmTRL6PRruK_pXDgs819RsuZbbX0A6_DWnTshMih9JKXbdzTCddzzYWQPqQReMHCoQ1QoRjIdMTDdw?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzxUrW0leHtQhjoTeHw3kkUut391w4uhfN_q7edNQgkUVpahvHqM3Rrua_xrmYWRxLLKphrmYKw4OQB9hq9En2qKwDAKDkflJLPiTbHrVBe3N7Fvi0h0yzhwiwpJkEJBnqETcPp4MgRNb8e-yh7-DWgmBNy-3hLO6ZBGqg5hN5QX8fCuYKOuHioNMti7ojil246-eZDzQaNzKYdt05e0M6Lth1CRBc7dQ?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GyCaT7Axwx5Pix806nPVC6zQhrp8wRsRfIgnkrdUIERpGjcl6W8EYbRkTel60Px-c800UM9pxSlJktl3r6Ms7TBDDcs5is8eRgiE5lILWXkFu3tg9WFWMDwfLxdmdc1GHmdvxqYKAAZOz8X5SWprD2wnncJMAXq0_4wERYqoEMF6pDklGIkH3o3QaVrTCi8jtFIW3XRxpEk9y9kRWc5xbnEFGwjO7_EQA?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GznAQo_0UdyyKSU2RHC33d2gPDn-MiSGqyugcM_iZ8i8zUlPGIBNcN56iK80ArU2r20QyzVXC7R-TrMVYZpHE4wdAKsloKVYeZMtZ5jjq0ksNfsuQ8uYrCTpdCs-QmgwadcwGdk-gqPlUuNSsLECRIGzW3ub2-oPC9hGPO0TWJZYT36mzx1T5VhzTyho6sE5yh09x2U62E_rxLJnUgzcz4peAEMJZwICQ?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gw0sCkewa9pq8l9PyrS6A_INox0V_BbKu1oihJ1PmQRPDNGsoRECutklFHwvem2lztrmS2vDW_kC6HffRw9578bfqzeGeFZqxwKj68gEeqNY_N-hsfPToY1MaNP0hpRq_-q6zzzq1xIvM5ikjOOaINwmYJix1CGPTJyHvM873nJ0uMYaf_EE9ElZjKDuL2Jtjwig10hmYmmXjBnGV-OaC6OMiQ3QwjxhQ?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GwHns672VxgHsWhzT56URPvN_UEi0FBGzhha0y6kYhVMbN5GxU_jHRNoYBlM5SI1hlc5mXjzDggvmn7BVi3NUOhFJuNtwGGSED1CkQ-7rDaC6rn2yoTMVh12VLTCg8R1WF-QcCItv9ahg7MHVH8hjgc9smPKKyFx9G0fZuLQw2Dv04ZYA_Nz_ycYd6kFTSUEK1PL3UN39MqVXShqKVAZQpbQ1RHCpj1-Q?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GyFyTbrvEQbxI8DEXqZcTJSqfVgOQbulqTWXxevF1BSuvVAL5vlZs0GqQATL86RTeadHVQ3mfbiRwm2k-fRoe6T42fJquHZRGlP0ErtXh0pDsih9zIUg_r7pEoWpmsEXicdSZH7a45-swuHyf9jAufwsAZpqiuI4P33PkOOprmVhLPcWwJ0XZ-u0Ab3Y3xJDMqA_Py6eju-jtRwYtCQzZkDzt4URd6kxQ?authuser=0&fife=s1200",
      ],
    },
    {
      id: "water-tank-construction",
      order: 6,
      stepId: "step-4",
      name: "Rainwater Tank Construction",
      locality: "Kapchorwa",
      category: "water",
      lat: 1.4107814,
      lon: 34.4048257,
      summary:
        "A youth-led construction crew building rainwater tanks to support vegetation survival and widen access to household and farm water systems.",
      evidence:
        "The stop also surfaced delivery issues such as high demand, the need for trainee support, and unresolved gender dynamics in artisan teams.",
      quote:
        "\"If you do not have enough artisans then people have to wait too long.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gx9lPcc9YRu58Y3H2yNJGUeE_1bFjj8SzAbVb2dNq3m38GzJqOP7DLTrbbLGUKo5U71bK2dJZ9bUkPr8nXipjvUOfhPHOrpcjwLy0rgnuNEa3BrMlowHFG7O4uZsY4YIFrbD4Tbj_Iv9lRslaIj6bunfuoK0Fo5eL-qN1wuNbQGacwhlxToq_cgvddnxjyvLClYQdQWOi8mzds2Vn2Tf95Tk7Y1nEmaqw?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GxQZ2iKmcx4a7bDYFTAbByqgQ59rI67oQo9mqL-mGB2WbjcxzoB67iyhIMYxTWW5SrXkHrU1RiFGwOufBBQp_vL9BPn2Mr7iXugRxVd52zXmLisiakXIm49WzNGMFEu3HyVwmItfGuYCe5iFxtwvVCvngpH0k-lsNouknmQzXFniDCgxybzdr4j08sq8-sHdrefW_U1mg79ZMJepq_q8E0wLi0K7_u2xQ?authuser=0&fife=s1200",
      ],
    },
    {
      id: "sifta-group",
      order: 7,
      stepId: "step-4",
      name: "SIFTA Farmers Group",
      locality: "Bukwo",
      category: "circular",
      lat: 1.3422497,
      lon: 34.6502922,
      summary:
        "A group linking biodigesters, bio-slurry, livestock feed, coffee revival, and visible improvements in soil life under pressure from land conflict and fuelwood costs.",
      evidence:
        "The field story describes biodigester knowledge spreading beyond the group, alongside farmer observations of stronger onion, banana, coffee, and Napier grass performance.",
      quote:
        "\"Everyone knows I have the sweetest greens.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gz2oWYf1SRFfPqVawSTko3yy0VRjejkxbQMXWt2jDJ4TR13GNh6bnF8JAWwBDKce3pK9plItVc1VmHiPtPaiM9XRFrFkCLvWBeXaiU4rUdo-bSgAGBFx7hyBmokW0ETbXOKDFb7TZKzCs2LLC3CHDBvPuU7NzfMzEcKewZA6QU-bU9g9RvnimxHfHuBV6xMCkHO1Y2EvnfhZEZq56ebnfMFTLnSZLn7NA?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GxZRAvA0heBnrmvWqY4UGpj7oALYgNvGwODLaFBkecK0MjkLJrRB1M3D1gwqpnhKPwdR2CgjLiMYQHS2sTpuLdaBtpuXC_Xo98yCGxKgw3j9WAXh5wZHWb7B73d33VD4LGT5gS03RcblFSIXs6hi9JhDXuC25Sx-cOKyy9ftsgV2XIdoqeCys9TQF7QFYXpo3kHjkypDlNEAdnjqLQ1y8UqB93MCBfn6w?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzXI-ed3S_3zQK4117c-z8aq9SSCGVi9dTn_dqo-JAOm5WXf_H9-PdLIDfRFT-OUoz-WFszVf5GUsC9YitNguHI6FLEdSsEUL8o87QXL5WRBpVMsE_CDXMGHyImL6CZnqHaHawkSz4yCmXawLhObZ6N5OrRHBcvmiDVbh3kNyrEwJip2xzV4eeu02xBdN4Ff2i9OW48-cQkU66st2Y_QW0P8BcmI7IEEA?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzXxaY34ZTDS0xx9CN5OzTymcdUMlPxoQR7qopjQqqPMwtxJytHIVjsfJLbvuvat5ZS46jgv8PQtKksNWj5sHefvKxoZ7IxAZjNhjl_0JnSobffBDSDEjFLSaX3VvavWKSQ5ozFiHLV2kpl7WZqq9aqdsiIN3eXJ24Zt-rT7nV7_6XhV5QWljoe42iGCMHTq_xlqnp4dDGIrFMR3tbuzp-TTA1soc8K7g?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzOgWjFKR8uXL3kdbOHwY23oNUNid8OvJZlYfihrFEE46Pd4Zil1pcFNIqwED8p5U-tIS7c4CFxw1c1cvghFpEjxr1z9h8bzK-P-XtFc6-DTEftrjA3U2S95ltMv0YRqOgxnS7VKnlmeSRABC9JGP0y0oaW0wdxEXBtMjQYVZz68B3Iapi3u5TbZkH2ZD4ZNKaQxVFoZiuobHlNIMkWrhG_qW42iiopLQ?authuser=0&fife=s1200",
      ],
    },
    {
      id: "tomtoo-women",
      order: 8,
      stepId: "step-2",
      name: "Tomtoo Women's Group",
      locality: "Bukwo",
      category: "soil",
      lat: 1.3442167,
      lon: 34.6980899,
      summary:
        "A concise but useful stop showing women-led adoption of bio-slurry and trenching in coffee plots, with visible crop greening as the central observation.",
      evidence:
        "The farmer described previously yellow coffee becoming green after home-made bio-fertilizer use, supported by visible trenches in the garden.",
      quote:
        "\"My coffee were yellowish. Since I sprayed, they became green.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GwEtPYFybZ_hFcd9TSyv6D814osGATl-dCxsidUzb72PYOQAANogvTkvQv6_h0mJZ9KYiZuYpJ0X0X60D5Ag5yoCDyOREueLkanJKObNYJc8pYkU4qprwiCEFwqCk73NvsabPD8uusFBKJmAHlpDRS3w23XbFo7AlOhy5FCZ9yPAwq17ihJD10WcrCMLQgbTIyB10kOS4aIAhCqKURTm2PzRV0Snx1_dQ?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzFWOdltlhtc7Sd6qnM-rN_akJ1kcdNUaqibgFtX-mp6iR2tXWmQMcc8Z3GfA4iaSiBGhOi6a4rWBi4tbzzpSqJSoMk5atEKfdOKbRe6XCXrEp_Y_OYqxv70WFqhQf3RaLVjb9-XeMB5fPV2ZNWNphCtm6DSwVz12UjRx9avQVwEu3VBmwmZuD-I6Ae21H5ZkpIeppF3bo3x6vQW6JltfSvL8jzhwvfjQ?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzRwvHTCKwAxV9_kvxiSyh8OLvOVbeQc4IIRQ4VWcQcaZeqEXJuNWcXeHIqX7oCgt8lBt_9lYVwoDN6w4bfqkU9qYXCldNH8S-TJQtrjMCwZU9oTgsCPx6nsC6ZIfRMDsv90RbssPiGnCAd1jh91Domv7hTbQDjBPy1l5fWOUl6hwjkESdIfJb--Gm9vjJaY1w74Oinh67P-jCjzp-EGXKVfTWGPQsnxw?authuser=0&fife=s1200",
      ],
    },
    {
      id: "tree-planting-hotspot",
      order: 9,
      stepId: "step-3",
      name: "Land Restoration Tree Planting Hotspot",
      locality: "Bukwo",
      category: "land",
      lat: 1.3388833,
      lon: 34.7093906,
      summary:
        "An erosion hotspot near settlement where tree planting was chosen for maintenance access and direct stabilization of a visibly degrading area.",
      evidence:
        "The field note reports about 4,000 planted trees, with roughly 80% surviving shortly after planting and around 60% still alive three months later.",
      quote:
        "\"We waited for the rains, so we planted late, but even when the rains came it was very little.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gzs-5RwcbT9L4jwNqCY7-810btz51_sWhW-4VbECyrEeZanDAUwtyjIhpJIaeXSTvXjm6QMDaQn20GQA6zLeQqtAcB7hj4wvewEMdgskmUhoWj0k47FUjNM0bnrztbXTPjWTQvX5QcAnuP6s0ygZtemP3Xvv3IsZd-ShbjvZbDLuc6PnJP_97Qy_hBxKiGcGJRWGydhRxIw6r_ZF0ad6iM8e_cTpvereQ?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GwNmATsQxXszzTlQ9X_85R5Pbq22OMQ6q3rPz8DuJI9yB9gq4Jedb0uq7zSnsj4hEoVgqjIt02TcfWU-ss2A28fGTl5vn9KsnWsf-UmOeeyk7g-rhAE2i7-RMT8GeSkB5H_oLG3r-8Ef0JWzGVb3PrS4s97fx1zPI5tCFh-E94_b8uvlF9JyUp1V8OhR_IkIJsiMPt5-JnqshPDoGTkk5mo8ypUQLWqJw?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GxcBJdJJYEMQnAg7BR7bEnJcByFWn7YqXA3m85pBl0w0ywF4gRqOH_1VzeEI5fD5pN6H7-yI6B5S9MioGo27UgwLOnyKnt0PLBQT9VGLnEapPlsgaUInD0F8Q3flL_pZZ2tpXuixa9Nuf-AL9XNxvG5swNDs4gqJZYovJ7Lk67HomqHRP0FsJ7n-bOkYDdcPr9CnSnWqz4CGmgBU-LkQRcqwIjjrifKXw?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GyFVgNVmaTRD3Zf7U4DkE1ayyn95ighX1vzSAZifESNN1XjjTCHntDdsQZ24Ecy3ezPpnfL6ANF9fVIctPFTMK3-mBuwsNBsbNtNGu090rqZ3TUs-ETDWh20Y10ydvfXXwtXu1sePOUyYSU7Zc7kMKdH02VRl0OHA_NVsahw3sKSRbpLq1INoZEd1xWVPSX3EoPzafYzHsrCfPA3Js9g9mjvvS9r7FOjA?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzN4qgznXpmGQWuzxv2_9N0rtoIGforxMuvpib2qYTD4uYLGMw8DyYIRymjMDQUmB0eWbYSuAii1NL1E0J9alU6mkfOk5SJTSy0Ni2_PLc6mgWgohWTIDfqzlmXeud-LlpF-dwCr-G2l8hGULvZZt8v53KPXUVs95bt5m2PlqmMCxs3r7YYyRH5mk_K4Ha9jdHFY6uxLzjSMIUZDx1uex09rqQdRKh79A?authuser=0&fife=s1200",
      ],
    },
    {
      id: "cheminy-group",
      order: 10,
      stepId: "step-2",
      name: "Cheminy Coffee Farmers Group",
      locality: "Kween",
      category: "soil",
      lat: 1.4107421,
      lon: 34.5811711,
      summary:
        "A flood-affected coffee area where trenches helped buffer damage and where extension work had to overcome skepticism about planting Napier grass near coffee.",
      evidence:
        "The stop is a strong example of how restoration adoption depends not only on technical advice but on responding to existing farmer experience and doubt.",
      quote:
        "\"The people who had trenches were at least spared a bit.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gw4sQzGBK4zli96fFSNkGSfUG-X8XMCp_avIrSCTRDAH54lXNa1sO_VS03onppuTcn7FX9TzjnXUqxeanvG7VWbMOU6HnATvYs1qtpGgGEgo8suHRhfbFEwQWdWHDXRj11iz7CrE5JQhE43RPmwUqQlAFT26_eIu_EJA7iMmDYLnFPgU7Llk_U92J-QWaDCE5KICwPYO_wx2pBXhaX_MhSNUr_65vSDNg?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GwExBbOF8vmHPY6UOAY1Fg--K3H-xXwBuJnc-o83u4Ex2WJCeWbYShF0160OmuV3Oz4TzsZ4qfVeW1HzleknCsTAnr58J2bGXnQn7og7Wv4Sz8KVrwKA7gzU9aaCUU4_Q3WgofmhIQlTJ8Eys0-VOOV4kFg2XgXD7D0c08KlSbtQ1IKqZ8Ygehn8y4Oizr1sO3VeoX8qfJKoFODlsLyHFHzRBP7gJ507Q?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GyrJ2Ts9ZbskqOGBl9s1XquureFgNA9PLEbC8lKbP5eZJ5SAec1u1Cft6nH0QUd5K1_Jlz19iCAfp51GHL1JIQyKj0Yc41YpYN8V0QHG17s-Nr4KbYlPCbOWG-RgHiefS0p4E53OhNFlb4iVkWpiY4uvV5wrTXdkZwyzFeCpjoPwonSSdHKhhqakH-CvdikhjonWccMtjbWUTNGOztxKpsKG7O-tf3zgg?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GwDJPvjpvnC03TpHFI61vv8LSMsMoalNgE7mfAl05xNQ-u-v6TE1VltEfZ4SKcFDVYQVweWZx9IFRNidMf_cqAuP1L-seGjLsu6uImHjL0w0FHljsvQ1LqwLzK7f0lrwy1NF_94egEvVYpSENDA3NsGbXVFS1mi0EXIL0XL7_6S-SPwl1oT21IWhG1dr633o_kKXaof3QBzVwi4GEsrcqnE-1EjpAag8w?authuser=0&fife=s1200",
      ],
    },
    {
      id: "techka-women",
      order: 11,
      stepId: "step-2",
      name: "Techka Women's Group",
      locality: "Kween",
      category: "soil",
      lat: 1.4171435,
      lon: 34.5262302,
      summary:
        "A teamwork story where women jointly dig trenches, share tools, preserve soil fertility, and describe reduced runoff in ways that are easy for a public audience to grasp.",
      evidence:
        "The group linked trenching to preserved fertility, better-looking coffee leaves, and stronger yields despite disease pressure.",
      quote:
        "\"What men can do, women do better.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GwCZnHxr4JTxIpAqz7lTOA5KQvzq1RQSS50NBEI68bARLiCevW0EldCeOi-CZtx0qteG8a1Y0BfUV0w-tXdeQ-wVEJoBMRpmIf--bwnu4e7QpFi2Rr9TbQGzFEO5-09JPrLNx4EiVe0Y2vx2fKBi-vv30zbx2V1UIYRAiRF67LT8G4L9nL8KrECIwtVjkvtApQDjb8wYCbuVj07pDevAN8oUUSCGunxwA?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzCe4kXBdHpQfqAfRFeB21qejG9vsubIexUSwTF_aOTO3RqMY-qVUi-n-y1CG2aZkg71JD87k-OywVd7W0GBoUc8Ult3QnBRkA0ojXHeHYOTso9aM2quJscakyCyntN_cKm8atfjgTs8N23la6cTRSmLDJNoe3DmsnsySsXpjg7p66Og6XBz8hHS0Ekv0FjcwplqSclodOFDTuPjYEME6IBYS-xk-e3QQ?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GyInmJniiTBmtc9NyC9DPgLEUUODrZaP-AI6y4uaW4PfysTuiYI2MQYkLI9h1cWXmD2-YTNCItYFqwaAfIbEuiUizzAGLvUncbAeelWyuJmDufmH78kVlnJHG-Pzs9lGdnS_F9Uqcep3iHPFSwrIlamlr1gk3RkfXDVePGwidYsrvOEky1W__9Fhw8sJQ15mPFgEYNLoK1PmkKD1HtxOuW0RCUqzz5vAA?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GwsARE2ip1KA_o7IcAzOfVRUgMzXNof_4CFnXL5I4E8cK208iuezawFYEvpmBTWS6uEQnmfCGBtqzYzru5iompZoBLs83WsTbql7G3kgc2hi1PE5uQOOmNRnhRynt0AP0ZHug4h77aGWBKXWM3lLh_EyMipJcDPAs68qH3Am7Kd8yVglW7-l8BCJBWWToshKkWURCuvvs73-7bJcagEuSovgeeF444JzA?authuser=0&fife=s1200",
      ],
    },
    {
      id: "biodigester-hotspot",
      order: 12,
      stepId: "step-4",
      name: "Biodigester Hotspot",
      locality: "Kapchorwa",
      category: "circular",
      lat: 1.3895621,
      lon: 34.4646984,
      summary:
        "A concentrated biodigester adoption area where households reported lower firewood use, faster cooking, and stronger matoke performance after bio-slurry application.",
      evidence:
        "The stop recorded 15 biodigesters already constructed and at least 5 more requests emerging, suggesting strong local demonstration effects.",
      quote:
        "\"Firewood is very expensive. That means there is certainly a benefit because you reduce at least by 50%.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzcteLbLj1xiZKOsIHY5wjWEON7nap1JPKsozNjqYqSRc17eUtr47Cxf8bw8pvSD76DWo4IKhDTLclskw_umZLtXlSoq_CgMVROn6StAF_up0n5mFZ3AB4hq2FVX35NynyVeExiOrm9yyZdmtT32NW8nwRRYMbDRA7UXx5bVxmMGqbMauFffRg0RBN4-qs_i8rfm_63PfyMV5dzjMwN9nMCqqDLMTZcEA?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GyFRG2h5GjTy4nNM84DqvHckjS-jWQo_isJWHvRR-f2zMb-HpaNNfhHip0m38uAiYFG_-5qyElRFtA8yiKz5tjsyRJkZdwKoVtPCDpc8ezaZeadSXFi9lB-BHfKTcuDIyO6IHg5-eNsjqA_GNn6SFljQYjmUk1-BefqIliHxDyHglSx0caowLsKWa6VxsHmoT0EDbNqACo483YB6YDEtF6_mAU45KSZIg?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gz8ce-xc3z51Gi4MpmfH7NeCJm1p48myII_GQTpPpG44BOQbR_3DEITP2oM9dHYCo4lJ5KazkEKV10V-FTwwZKu-NAjiFav9vfJD6poJoGrX5idG0J3eqQZjLl9fs_7tLAo4kdzueGhi_VHV5sk8jTSkKl0oY4b04zjzLSqhNdLWfGbIOEQornp-JxZzsDyYHnbAieANtF4fTZ1ZRQT0Hm0yjYA37LPag?authuser=0&fife=s1200",
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_GzAtOFE3TLEomXeJDdA2zx3jwUmD0TAalXvGNQDCRTBYBa3FRUYrklw2ohiWIghGs0rExWsKWRXd2bQnQ2fv-fWOHV42l22g_oIu7SAnwi6Xm_d7ShRJwsOVBdVNWfFXAecttSG1vZD7Hn5SdFOmAlp-ogdFkbidMzgT9ATBMFG_Mdc8QEOm5K7f6DNugwL5fuIobnZgq1LfzcT9umZkUztow2o7O5qbg?authuser=0&fife=s1200",
      ],
    },
    {
      id: "cisco-rainwater",
      order: 13,
      stepId: "step-4",
      name: "Rainwater Tank at Cisco's Farm",
      locality: "Kapchorwa",
      category: "water",
      lat: 1.3900619,
      lon: 34.4600542,
      summary:
        "A household water story that connects steep terrain, high water bills, biogas use, and rapid peer-to-peer replication once a tank is visible on the ground.",
      evidence:
        "The farmer expected monthly water costs to fall from around UGX 150,000 to below UGX 30,000, and a neighbor commissioned a tank immediately after seeing the first build.",
      quote:
        "\"You will not leave this place until you also construct one for me.\"",
      photos: [
        "https://earth.usercontent.google.com/hostedimage/e/*/4AE5a_Gzpu-wNPgU4VZDwiotPI3Z-Q9us2B-G8X4rCKfgRUJOFv2xKt2HQh_wSg9_K7h1WRmNb3OFkw5EfbmIXz4tPWdQlKSgULoZhPg3JoUFra3KjcXh_NHx6pgRYCWdqBWnwxYPfLfUobW_C-OCsO5ovKnrxEtDqsx-0f996gm0Re1kPmA6gqp8EYtI_8fPOlhDdFyiPnZ6rI3zqPhbmnPziHIGiBAPABJ2rQ?authuser=0&fife=s1200",
      ],
    },
  ],
};

export default landscape;
