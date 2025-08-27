
import { render, screen } from '@testing-library/react'
import Header from '../src/component/Header'
import "@testing-library/jest-dom"
import { describe } from 'vitest'




describe("Sample Component", () => {
    it('should show input field', () => {
        render(<Header />)

        const title=screen.getByText(/student DashBoard/i)
        expect(title).toBeInTheDocument()

    })})