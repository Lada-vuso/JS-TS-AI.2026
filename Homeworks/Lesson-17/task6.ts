function runTask6() {
    let age = Number(prompt("Введіть вік"))

    if (age < 0) {
        Logger.logError("Вік не може бути від'ємним")
    } else if (age > 120) {
        Logger.logWarning("Вік занадто великий")
    } else {
        Logger.logMessage("Вік записано")
    }
    alert(`Кількість помилок: ${Logger.errorCount}
            Кількість попереджень: ${Logger.warningCount}
            Кількість повідомлень: ${Logger.messageCount}`
    )

    
}

class Logger {
    static errorCount: number = 0
    static warningCount: number = 0
    static messageCount: number = 0

    static logError(message: string): void {
        Logger.errorCount ++
        console.error(message)
    }

    static logWarning(message: string): void {
        Logger.warningCount ++
        console.warn(message)
    }

    static logMessage(message: string): void {
        Logger.messageCount ++
        console.log(message)
    }
}