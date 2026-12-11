-- Доп. выплаты теперь задаются процентом от стоимости обработки автомобиля.
ALTER TABLE "payroll_bonus_types"
ADD COLUMN "percent" DOUBLE PRECISION NOT NULL DEFAULT 0;

-- Стоимость автомобиля фиксируется в начислении на момент назначения сотрудника.
ALTER TABLE "payroll_entries"
ADD COLUMN "priceRub" INTEGER NOT NULL DEFAULT 0;

-- Процент сохраняется в самой выплате вместе с рассчитанной суммой для истории.
ALTER TABLE "payroll_bonuses"
ADD COLUMN "percent" DOUBLE PRECISION NOT NULL DEFAULT 0;
