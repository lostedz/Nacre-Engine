<p align="center">
  <img src="media/nacre.png" width="88" height="88" alt="Nacre’s iridescent shell">
</p>

<h1 align="center">Nacre Engine</h1>

<p align="center">A 3D game engine with real-time rendering, material editing, and a timeline for reviewing gameplay.</p>

<p align="center">
  <a href="https://github.com/lostedz/Nacre-Engine/releases/latest"><strong>Download</strong></a> &nbsp;·&nbsp;
  <a href="https://lostedz.github.io/Nacre-Engine/"><strong>Visit the website</strong></a> &nbsp;·&nbsp;
  <a href="#pearl">Pearl</a> &nbsp;·&nbsp;
  <a href="#materials">Materials</a> &nbsp;·&nbsp;
  <a href="#lighting-and-reflections">Lighting and reflections</a>
</p>

![A pearl and a gold sphere in a flooded marble hall, with rippling reflections above a submerged block.](media/water.png)

## Download

Get the installer from the [latest release](https://github.com/lostedz/Nacre-Engine/releases/latest). It includes the editor, *Pearl*, and example scenes.

You need Windows 11 and a graphics card with ray tracing and mesh shaders: GeForce RTX, Radeon RX 6000, Intel Arc, or newer. The first start of *Pearl* takes several minutes while its temple is computed.

## Pearl

In *Pearl*, you roll a pearl across broken marble slabs, along a fallen column, and over a narrow bridge to a domed temple. An open shell waits inside.

![Pearl running in the Nacre editor with the game viewport above a seven-second timeline.](media/pearl-editor.png)

The game runs in the editor viewport. The **Time** panel below it lets you step through a run, change playback speed, and mark moments to compare. Here, the playhead is at tick 420, seven seconds into the run.

<details>
<summary><strong>Follow the route through the temple</strong> · 16 gameplay frames, including the ending</summary>

![Pearl’s route from the colonnade across stepping stones and floor plates to the shell inside the temple.](media/pearl-sequence.png)

</details>

<details>
<summary><strong>Explore Nacre Hall</strong> · 8 environment views</summary>

![The shell, colonnade, bridge, bronze doors, and views into and around the domed hall.](media/nacre-hall.png)

</details>

## Materials

The same light falls across marble, glass, soap film, metal, and pearl in this test scene. Each material appears on both a sphere and a block, so you can compare how its highlights change across curved and flat surfaces.

![The material library, a scene of paired spheres and blocks, and the Inspector showing a preview of nacre.](media/materials.png)

The **Inspector** shows the nacre material with a film thickness of 395 nm. Switch the preview between a ball, box, ring, and shell to see how the iridescence follows each shape.

## Lighting and reflections

![Long diagonal shadows and reflections of marble columns and a gold sphere on a polished floor.](media/colonnade.png)

In the dry colonnade, the floor mirrors the gold sphere and the bases of the columns. In the flooded hall above, ripples break those reflections into bands, and a web of light crosses the stone beneath the water.

---

This repository showcases Nacre Engine and *Pearl*. The engine source code is private.
