---
title: Optimal Transport & Geometry
description: Developing efficient computational methods for optimal transport with applications to single-cell biology, trajectory inference, and generative modeling.
status: active
tags:
  - optimal-transport
  - differential-geometry
  - machine-learning
  - computational-biology
image: ../../assets/research/optimal-transport.png
members:
  - alexander-tong
  - katarina-petrovic
publications:
  - petrovic2026globaltransportcouplings
  - remiflamary2021potpythonoptimal
  - tong2021diffusionearthmovers
  - tong2023improvingandgeneralizing
  - kirillneklyudov2024acomputationalframework
  - guillaumehuguet2023geodesicsinkhornfor
  - lazaratanackovic2025metaflowmatching
  - kacperkapusniak2024metricflowmatching
  - tong2020interpolatingoptimaltransport
  - samleone2023graphfouriermmd
  - tong2022embeddingsignalson
---

Optimal transport provides a principled mathematical framework for comparing probability distributions and understanding the geometry of data. Our group has contributed foundational tools to this area, including POT: Python Optimal Transport—one of the most widely used OT libraries—and theoretical advances in diffusion Earth Mover's distance and Wasserstein Lagrangian flows.

We develop efficient computational methods for optimal transport on manifolds and graphs, with applications to single-cell biology, trajectory inference, and generative modeling. Our work on minibatch optimal transport for flow matching demonstrated how OT can improve the training of generative models by providing better couplings between source and target distributions, which we have extended to global transport couplings for classifier-free guided flows.

## Key Directions

- **Computational Frameworks**: Efficient algorithms for Wasserstein flows, geodesic Sinkhorn on manifolds, and transport on graphs
- **Generative Modeling**: Minibatch OT for flow matching, global transport couplings for classifier-free guided flows, and meta flow matching on the Wasserstein manifold
- **Biological Applications**: Trajectory inference, metric flow matching for smooth interpolations on data manifolds
- **Graph Signal Processing**: Diffusion EMD, unbalanced OT, and graph Fourier MMD for network data
