import { Env } from '@/env'
import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import * as nodemailer from 'nodemailer'

interface MailError extends Error {
  code?: string
  command?: string
}

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter
  private readonly logger = new Logger(MailService.name)

  constructor(private configService: ConfigService<Env, true>) {
    const user = this.configService.get('MAILER_USER', { infer: true })
    const pass = this.configService.get('MAILER_PASS', { infer: true })

    this.logger.log(`Initializing mail service with user: ${user}`)

    // Configuração mais detalhada do transporter
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // true para 465, false para outras portas
      service: 'gmail',
      auth: {
        user,
        pass, // Certifique-se de que é uma senha de aplicativo
      },
      tls: {
        rejectUnauthorized: false, // Ajuda em ambientes de desenvolvimento
      },
    })

    // Verify connection configuration
    this.transporter.verify((error) => {
      if (error) {
        this.logger.error('Error verifying mail configuration:', error)
        this.logger.error('Error details:', {
          message: (error as Error).message,
          stack: (error as Error).stack,
        })
      } else {
        this.logger.log('Mail service is ready to send messages')
      }
    })
  }

  async sendPasswordResetEmail(to: string, token: string) {
    const resetLink = `http://localhost:8080/changePassword?token=${token}`
    const from = this.configService.get('MAILER_USER', { infer: true })

    this.logger.log(`Attempting to send password reset email to: ${to}`)
    this.logger.log(`From address: ${from}`)

    const mailOptions = {
      from,
      to,
      subject: 'Password Reset',
      html: `<p>Você requisitou uma mudança de senha.</p><a href="${resetLink}">Clique aqui para redefinir a senha</a>`,
    }

    try {
      // Adicionado o await aqui
      const info = await this.transporter.sendMail(mailOptions)

      this.logger.log(
        `Password reset email sent successfully to ${to}: ${info.messageId}`,
      )

      return info
    } catch (error) {
      const mailError = error as MailError

      this.logger.error(
        `Error sending password reset email to ${to}:`,
        mailError,
      )

      this.logger.error('Error details:', {
        message: mailError.message,
        code: mailError.code,
        command: mailError.command,
        stack: mailError.stack,
      })

      throw mailError
    }
  }

  async sendResultMail(to: string, intelType: string | undefined) {
    const from = this.configService.get('MAILER_USER', { infer: true })

    this.logger.log(`Attempting to send result email to: ${to}`)
    this.logger.log(`From address: ${from}`)

    const mailOptions = {
      from,
      to,
      subject: 'Resultado do Teste Polymathech',
      html: `<p>Seu resultado no teste Polymathech: ${intelType}</p>`,
    }

    try {
      const info = await this.transporter.sendMail(mailOptions)

      this.logger.log(
        `Result email sent successfully to ${to}: ${info.messageId}`,
      )

      return info
    } catch (error) {
      const mailError = error as MailError

      this.logger.error(`Error sending result email to ${to}:`, mailError)
      this.logger.error('Error details:', {
        message: mailError.message,
        code: mailError.code,
        command: mailError.command,
        stack: mailError.stack,
      })

      throw mailError
    }
  }
}
