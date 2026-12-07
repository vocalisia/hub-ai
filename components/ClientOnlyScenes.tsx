'use client'

import dynamic from 'next/dynamic'

export const Globe3D = dynamic(() => import('./Globe3D'), { ssr: false })
export const NeuralNetworkBuilder = dynamic(() => import('./games/NeuralNetworkBuilder'), { ssr: false })
export const PipelineChallenge = dynamic(() => import('./games/PipelineChallenge'), { ssr: false })
export const MemoryIA = dynamic(() => import('./games/MemoryIA'), { ssr: false })
export const PromptGame = dynamic(() => import('./games/PromptGame'), { ssr: false })
