type Position = { x: number; y: number };

enum CarriageState {
    UP = "UP",
    DOWN = "DOWN"
}

enum LineColor {
    BLACK = "black",
    RED = "red",
    GREEN = "green"
}

interface Logger {
    log(message: string): void;
}

class LogToConsole implements Logger {
    log(message: string): void {
        console.log(message);
    }
}

class Plotter {
    private position: Position;
    private color: LineColor;
    private angle: number;
    private carriageState: CarriageState;
    private logger: Logger;

    constructor(logger: Logger) {
        this.logger = logger;
        this.position = { x: 0, y: 0 };
        this.color = LineColor.BLACK;
        this.angle = 0;
        this.carriageState = CarriageState.UP;
    }

    setPosition(position: Position): void {
        this.position = position;
    }

    setColor(color: LineColor): void {
        this.color = color;
    }

    setAngle(angle: number): void {
        if (angle < 0 || angle > 360) {
            throw new Error("Недопустимый угол");
        }
        this.angle = angle;
    }

    turnCarriageUp(): void {
        this.carriageState = CarriageState.UP;
    }

    turnCarriageDown(): void {
        this.carriageState = CarriageState.DOWN;
    }

    private calcNewPosition(distance: number): Position {
        const angleInRads = this.angle * Math.PI / 180;
        const x = this.position.x + distance * Math.cos(angleInRads);
        const y = this.position.y + distance * Math.sin(angleInRads);
        return { x: Math.round(x), y: Math.round(y) };
    }

    private drawLine(from: Position, to: Position): void {
        this.logger.log(`...чертим линию из (${from.x}, ${from.y}) в (${to.x}, ${to.y}) используя ${this.color} цвет.`);
    }

    move(distance: number): void {
        const newPosition = this.calcNewPosition(distance);

        if (this.carriageState === CarriageState.DOWN) {
            this.drawLine(this.position, newPosition);
        } else {
            this.logger.log(`...передвигаем с (${this.position.x}, ${this.position.y}) на (${newPosition.x}, ${newPosition.y})`);
        }

        this.position = newPosition;
    }
}

const logger = new LogToConsole();
const plotter = new Plotter(logger);

plotter.turnCarriageDown();
plotter.move(5);